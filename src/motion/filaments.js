const curves = [
  [[-3.5,-.82,.18],[-1.62,-1.8,-.36],[-.16,1.7,.94],[3.40,.58,-.58]],
  [[-3.58,-.75,.30],[-1.51,-1.61,-.18],[-.10,1.51,.77],[3.42,.73,-.44]],
  [[-3.6,.15,-.56],[-.92,1.9,.14],[.67,-1.3,.96],[3.46,-.52,.11]],
  [[-3.43,.24,-.40],[-1.13,1.86,.06],[.52,-1.08,.87],[3.55,-.69,.26]],
  [[-3.6,.78,.51],[-1.31,1.36,-.54],[1.61,-.72,-.61],[3.50,.32,-.78]],
  [[-3.65,.84,.63],[-1.22,1.47,-.43],[1.48,-.65,-.46],[3.56,.38,-.67]],
  [[-3.57,-1.15,.35],[-1.95,-.17,1.1],[.38,-1.12,-.58],[3.46,1.04,.60]],
  [[-3.43,1.02,-.34],[-1.15,-.73,-.62],[1.95,-1.07,.65],[3.43,.77,.05]],
  [[-3.51,-.46,-.82],[-.19,-.5,.27],[.86,1.04,.81],[3.46,-.11,.18]],
  [[-3.56,.92,.85],[-.86,.08,1.25],[1.2,-.78,-.32],[3.47,-.84,-.75]],
]

// The same points have a second address on one of these intersecting Bézier curves.
export function filamentGeometry(count) {
  const points = new Float32Array(count * 4)
  const span = Math.ceil(count / curves.length) - 1

  for (let i = 0; i < count; i++) {
    const curve = curves[i % curves.length]
    const t = Math.floor(i / curves.length) / span
    const r = 1 - t
    const weights = [r ** 3, 3 * r * r * t, 3 * r * t * t, t ** 3]
    const offset = i * 4

    for (let axis = 0; axis < 3; axis++) {
      points[offset + axis] = curve.reduce((value, point, k) => value + point[axis] * weights[k], 0)
    }
    // Alternate the direction of trace along adjacent curves.
    points[offset + 3] = (i % curves.length) % 3 === 0 ? 1 - t : t
  }
  return points
}

export function mix(a, b, amount) {
  return a + (b - a) * amount
}

export function easeBetween(start, end, progress) {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)))
  return t * t * (3 - 2 * t)
}
