// Writes the rendered page into dist/index.html after `vite build`, so search
// engines and link-preview bots get the full content without running JavaScript.
// The browser then hydrates this HTML (see src/main.tsx).
import { readFile, rm, writeFile } from 'node:fs/promises'

const indexFile = new URL('../dist/index.html', import.meta.url)
const serverDir = new URL('../dist-ssr/', import.meta.url)
const placeholder = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', serverDir).href)
const template = await readFile(indexFile, 'utf8')
if (!template.includes(placeholder)) throw new Error(`prerender: ${placeholder} not found in dist/index.html`)

const appHtml = render()
await writeFile(indexFile, template.replace(placeholder, () => `<div id="root">${appHtml}</div>`))
await rm(serverDir, { recursive: true, force: true })

console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(1)} kB of HTML into dist/index.html`)
