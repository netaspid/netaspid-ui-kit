import { mkdirSync, writeFileSync, readFileSync, copyFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'

export async function gallery(root, out) {
  const local = createRequire(resolve(root, 'package.json'))
  const { renderToStaticMarkup } = local('react-dom/server')
  const { createElement } = local('react')
  const pkg = join(root, 'node_modules/netaspid-ui-kit')
  const read = (file) => readFileSync(join(pkg, file), 'utf8')
  const guide = read('docs/migration.md')
  const examples = new Map()
  for (const [, name, path, module] of guide.matchAll(/^\| \[([^\]]+)\]\(([^)]+)\) \| ([^|]+) \|/gm)) {
    if (!examples.has(module)) examples.set(module, [name, path])
  }
  const site = join(out, 'gallery')
  mkdirSync(site, { recursive: true })
  copyFileSync(join(pkg, 'dist/styles.css'), join(site, 'styles.css'))
  const ts = local('typescript')
  mkdirSync(join(root, 'rendered'), { recursive: true })
  const samples = []
  for (const [name, path] of examples.values()) {
    const file = join(root, 'rendered', 'docs-' + path.replaceAll('/', '-') + '-0.js')
    const source = readFileSync(file.replace('rendered', 'examples').replace(/\.js$/, '.tsx'), 'utf8')
    const { outputText } = ts.transpileModule(source, {
      fileName: name + '.tsx',
      compilerOptions: {
        jsx: ts.JsxEmit.ReactJSX,
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
      },
    })
    const bindings = [...source.matchAll(/declare function (\w+)/g)]
      .map((match) => 'function ' + match[1] + '(){throw Error("Unexpected call during server render")}')
      .join('\n')
    writeFileSync(file, bindings + '\n' + outputText)
    const module = await import(pathToFileURL(file).href)
    const element = module.example ?? createElement(module.SaveButton, { saving: false, onSave: () => {} })
    const content = renderToStaticMarkup(element)
    assert(content.length > 0, name)
    samples.push('<article data-example="' + name + '"><h2>' + name + '</h2>' + content + '</article>')
  }
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    const issues = []
    for (let i = 0; i < samples.length; i += 12) {
      const file = join(site, 'examples-' + i + '.html')
      writeFileSync(
        file,
        '<!doctype html><html lang="en"><title>Components</title><link rel="stylesheet" href="styles.css"><style>body{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:16px;font:14px sans-serif}article[data-example]{min-width:0;padding:16px;border:1px solid #ddd}h2{font:600 16px sans-serif}img{max-width:100%}</style><body data-style="enterprise" data-theme="light">' +
          samples.slice(i, i + 12).join('') +
          '</body></html>',
      )
      await page.goto(pathToFileURL(file).href)
      await page.evaluate(() => document.fonts.ready)
      for (const width of [360, 1280]) {
        await page.setViewportSize({ width, height: 800 })
        const over = await page
          .locator('[data-example]')
          .evaluateAll((nodes) =>
            nodes
              .filter((node) => node.scrollWidth > node.clientWidth + 1)
              .map((node) => node.dataset.example),
          )
        if (over.length) issues.push([width, ...over])
        await page.screenshot({
          path: join(site, width + '-' + i + '.png'),
          animations: 'disabled',
          fullPage: true,
        })
      }
    }
    writeFileSync(join(site, 'overflow.json'), JSON.stringify(issues))
    console.log(samples.length + ' gallery examples')
    assert.deepEqual(issues, [])
  } finally {
    await browser.close()
  }
}
