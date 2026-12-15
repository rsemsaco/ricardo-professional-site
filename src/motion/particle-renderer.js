const TAU = Math.PI * 2

function particleGeometry(count) {
  let seed = 1733
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const points = new Float32Array(count * 7)

  for (let i = 0; i < count; i++) {
    const spin = random() * TAU
    const offset = random() + random() + random() - 1.5
    const layer = i % 3 - 1
    const radius = 1.63 + .23 * Math.cos(3 * spin) + layer * .16 + .26 * offset
    const dust = i % 17 === 0
    const x = (random() - .5) * (dust ? 7.5 : 5.9)
    const lane = (random() - .5) * (dust ? 3.8 : 1.8)
    const wave = Math.sin(x * 1.85 + lane * 1.3) * .45
    const index = i * 7

    points[index] = dust ? x : 1.26 * radius * Math.cos(spin)
    points[index + 1] = dust ? lane : .55 * radius * Math.sin(spin) + .24 * Math.cos(spin * 2) + .38 * offset
    points[index + 2] = dust ? offset : .72 * radius * Math.sin(spin) + .32 * Math.sin(spin * 3) + layer * .18
    points[index + 3] = x
    points[index + 4] = dust ? lane : wave + lane * .62 + layer * .095
    points[index + 5] = dust ? offset : lane * .72 + .42 * Math.cos(x * 1.4) + .42 * offset
    points[index + 6] = random()
  }
  return points
}

const vertexSource = `
attribute vec3 orbital;
attribute vec3 wave;
attribute float seed;
uniform vec2 frame;
uniform vec2 cursor;
uniform float pixelRatio;
uniform float elapsed;
uniform float mode;
uniform float progress;
varying float density;
varying float sparkle;

void main() {
  vec3 p = mix(orbital, wave, mode);
  p.y += sin(p.x * 2.6 + elapsed * .54 + p.z) * .14;
  p.z += cos(p.x * 1.2 - elapsed * .39 + p.y) * .20;

  float yaw = sin(elapsed * .24) * .16 + cursor.x * .18;
  float pitch = -.18 + sin(elapsed * .17) * .09 + cursor.y * .19;
  vec3 q = vec3(
    p.x * cos(yaw) + p.z * sin(yaw),
    p.y * cos(pitch) - p.z * sin(pitch),
    p.z * cos(yaw) - p.x * sin(yaw)
  );

  float lens = 1.0 / (1.0 + q.z * .17);
  float widthFactor = clamp(frame.x / frame.y, .68, 1.0);
  vec2 fit = min(frame.x, frame.y) / frame;
  vec2 screen = q.xy * fit * lens * .62 * (1.0 + progress * .22);
  screen.x *= widthFactor;
  screen.y += progress * .34;

  gl_Position = vec4(screen, 0.0, 1.0);
  gl_PointSize = pixelRatio * (1.45 + seed * 2.0) * lens;

  density = (.2 + seed * .57) * (.74 + .26 * sin(seed * 83.0 + elapsed * 1.02));
  density *= (1.0 - progress * .74) * mix(.68, 1.0, smoothstep(.06, .24, abs(screen.y)));
  sparkle = smoothstep(.94, 1.0, seed) * .44;
}
`

const fragmentSource = `
precision mediump float;
varying float density;
varying float sparkle;

void main() {
  float distance = length(gl_PointCoord - .5);
  float glow = (1.0 - smoothstep(.045, .51, distance));
  vec3 cobalt = vec3(.122, .345, .949);
  vec3 ice = vec3(.65, .81, 1.0);
  gl_FragColor = vec4(mix(cobalt, ice, sparkle), glow * density);
}
`

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader)
    gl.deleteShader(shader)
    throw new Error(message)
  }
  return shader
}

function webglRenderer() {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
  if (!gl) return null

  const program = gl.createProgram()
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)

  const count = 9000
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, particleGeometry(count), gl.STATIC_DRAW)
  for (const [name, size, offset] of [['orbital', 3, 0], ['wave', 3, 12], ['seed', 1, 24]]) {
    const attribute = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(attribute)
    gl.vertexAttribPointer(attribute, size, gl.FLOAT, false, 28, offset)
  }

  const uniforms = Object.fromEntries(
    ['frame', 'cursor', 'pixelRatio', 'elapsed', 'mode', 'progress'].map((key) => [key, gl.getUniformLocation(program, key)]),
  )
  gl.clearColor(.013, .018, .037, 1)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE)

  return {
    name: 'webgl',
    canvas,
    resize(ratio) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uniforms.frame, canvas.width, canvas.height)
      gl.uniform1f(uniforms.pixelRatio, ratio)
    },
    draw({ elapsed, mode, x, y, progress }) {
      gl.uniform2f(uniforms.cursor, x, y)
      gl.uniform1f(uniforms.elapsed, elapsed)
      gl.uniform1f(uniforms.mode, mode)
      gl.uniform1f(uniforms.progress, progress)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, count)
    },
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

function canvasRenderer() {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) return null

  const points = particleGeometry(3800)
  let ratio = 1

  return {
    name: 'canvas2d',
    canvas,
    resize(value) { ratio = value },
    draw({ elapsed, mode, x, y, progress }) {
      const { width, height } = canvas
      const scale = Math.min(width, height) * .31 * (1 + .22 * progress)
      const fit = Math.max(.68, Math.min(1, width / height))
      const yaw = Math.sin(elapsed * .24) * .16 + x * .18
      const pitch = -.18 + Math.sin(elapsed * .17) * .09 + y * .19
      const cosYaw = Math.cos(yaw)
      const sinYaw = Math.sin(yaw)
      const cosPitch = Math.cos(pitch)
      const sinPitch = Math.sin(pitch)

      context.fillStyle = '#03050a'
      context.fillRect(0, 0, width, height)
      context.fillStyle = '#2864ff'
      for (let i = 0; i < points.length; i += 7) {
        const px = points[i] + (points[i + 3] - points[i]) * mode
        const py = points[i + 1] + (points[i + 4] - points[i + 1]) * mode
        const pz = points[i + 2] + (points[i + 5] - points[i + 2]) * mode
        const flow = Math.sin(px * 2.6 + elapsed * .54 + pz) * .14
        const wave = pz + Math.cos(px * 1.2 - elapsed * .39 + py) * .2
        const lens = 1 / (1 + (wave * cosYaw - px * sinYaw) * .17)
        const nx = (px * cosYaw + wave * sinYaw) * scale * fit * lens
        const ny = ((py + flow) * cosPitch - wave * sinPitch) * scale * lens
        const seed = points[i + 6]
        const size = ratio * (.65 + seed * 1.75) * lens
        const titleClearance = .68 + .32 * Math.min(1, Math.abs(ny) / (height * .12))
        context.globalAlpha = (.18 + seed * .62) * (1 - progress * .74) * titleClearance
        context.fillRect(width * .5 + nx, height * (.5 - progress * .17) - ny, size, size)
      }
      context.globalAlpha = 1
    },
    dispose() {},
  }
}

export function createParticleRenderer() {
  try {
    return webglRenderer() || canvasRenderer()
  } catch {
    return canvasRenderer()
  }
}
