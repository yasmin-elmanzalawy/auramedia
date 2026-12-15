// After the build, writes a ready-made HTML file for every page, plus 404.html, sitemap.xml and robots.txt,
// so search engines see full content and GitHub Pages can serve each URL directly.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { siteUrl } from '../site.config.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { render, routes, metaFor } = await import(pathToFileURL(join(root, 'dist-server/entry-server.js')).href)
const { contact } = await import(pathToFileURL(join(root, 'src/content.js')).href)
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const urlFor = path => siteUrl + (path === '/' ? '/' : path + '/')

const org = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': siteUrl + '/#org',
  name: 'Aura',
  alternateName: 'AURA Media',
  description: 'Digital marketing agency in Egypt offering social media management, content creation and community management.',
  url: siteUrl + '/',
  logo: siteUrl + '/logo.png',
  image: siteUrl + '/og-image.jpg',
  email: contact.email,
  telephone: '+' + contact.phoneIntl,
  address: { '@type': 'PostalAddress', addressCountry: 'EG' },
  areaServed: { '@type': 'Country', name: 'Egypt' },
  foundingDate: '2026',
  sameAs: [contact.instagram, contact.facebook].filter(Boolean),
}

function head(path, { noindex = false } = {}) {
  const m = metaFor(path)
  const url = urlFor(path)
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Aura">',
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${siteUrl}/og-image.jpg">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">${JSON.stringify(org).replace(/</g, '\\u003c')}</script>`,
  ].join('\n')
}

const page = (path, opts) => template.replace('<!--app-head-->', head(path, opts)).replace('<!--app-html-->', render(path))

for (const path of routes) {
  const dir = join(dist, path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), page(path))
}
writeFileSync(join(dist, '404.html'), page('/404', { noindex: true }))

const today = new Date().toISOString().slice(0, 10)
writeFileSync(join(dist, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map(p => `  <url><loc>${urlFor(p)}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
  '\n</urlset>\n')
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

rmSync(join(root, 'dist-server'), { recursive: true, force: true })
console.log(`Prerendered ${routes.length} pages + 404.html, sitemap.xml, robots.txt`)
