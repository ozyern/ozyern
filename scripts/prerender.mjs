import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const distDir = resolve(root, 'dist')
const distHtmlPath = resolve(distDir, 'index.html')
const ssrDir = resolve(root, '.ssr-tmp')
const ssrEntry = pathToFileURL(resolve(ssrDir, 'entry-server.js')).href

const { render } = await import(ssrEntry)
const appHtml = render()
const template = readFileSync(distHtmlPath, 'utf8')
let html = template.replace('<!--app-->', appHtml)

if (html === template) {
  throw new Error('Prerender marker <!--app--> was not found in dist/index.html')
}

// Inline the single small stylesheet so first paint needs zero extra network round-trips.
const cssMatch = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
if (cssMatch) {
  const cssRel = cssMatch[1].replace(/^\//, '')
  const cssFile = resolve(distDir, cssRel)
  const cssText = readFileSync(cssFile, 'utf8')
  html = html.replace(cssMatch[0], `<style>${cssText}</style>`)
}

writeFileSync(distHtmlPath, html, 'utf8')
rmSync(ssrDir, { recursive: true, force: true })
console.log('Prerendered static HTML and inlined stylesheet into dist/index.html')
