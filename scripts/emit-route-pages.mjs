import { mkdir, readFile, writeFile, access } from 'node:fs/promises'
import { getPageMeta } from '../src/data/pageMeta.js'

const dist = new URL('../dist/', import.meta.url)
const index = await readFile(new URL('index.html', dist), 'utf8')

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function replaceOne(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error('Missing HTML metadata: ' + pattern)
  return html.replace(pattern, () => replacement)
}

function render(mode) {
  const page = getPageMeta(mode)
  let html = replaceOne(index, /<title>[^<]*<\/title>/, '<title>' + escapeHtml(page.title) + '</title>')
  const values = [
    ['name', 'description', page.description],
    ['name', 'theme-color', page.themeColor],
    ['property', 'og:title', page.socialTitle],
    ['property', 'og:description', page.description],
    ['property', 'og:url', page.canonical],
    ['property', 'og:image', page.socialImage],
    ['name', 'twitter:title', page.socialTitle],
    ['name', 'twitter:description', page.description],
    ['name', 'twitter:image', page.socialImage],
  ]
  for (const [attribute, name, value] of values) {
    const pattern = new RegExp('<meta ' + attribute + '="' + name + '" content="[^"]*"\\s*\\/?>')
    html = replaceOne(html, pattern, '<meta ' + attribute + '="' + name + '" content="' + escapeHtml(value) + '" />')
  }
  html = replaceOne(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, '<link rel="canonical" href="' + escapeHtml(page.canonical) + '" />')
  return html
}

for (const mode of ['psychology', 'data']) {
  const page = getPageMeta(mode)
  await access(new URL(page.imagePath, dist))
  const route = new URL(page.slug + '/', dist)
  await mkdir(route, { recursive: true })
  await writeFile(new URL('index.html', route), render(mode))
  console.log('Static SEO entry:', page.slug + '/index.html', page.title)
}
await writeFile(new URL('index.html', dist), render('psychology'))
for (const name of ['404.html', 'robots.txt', 'sitemap.xml', 'site.webmanifest', 'favicon.ico', 'favicon-rm.png']) {
  await access(new URL(name, dist))
}
