import { chromium, firefox, webkit, expect } from '@playwright/test'
import { build, preview } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'
import assert from 'node:assert/strict'

export async function browserSuite(root, out, browsers = ['chromium', 'firefox', 'webkit']) {
  const requirements = createRequire(resolve(root, 'package.json'))
  const { markup } = await import(pathToFileURL(resolve(root, 'compiled/server.js')).href)
  for (const name of ['Anna', 'Relay', 'Sensor', 'Throughput', 'Storage', 'Voltage'])
    assert(markup.includes(name), name)
  const write = (file, content) => writeFileSync(resolve(root, file), content)
  const base = {
    root,
    configFile: false,
    logLevel: 'error',
    esbuild: { jsx: 'automatic' },
    resolve: { dedupe: ['react', 'react-dom'] },
  }
  const pageShell =
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Consumer</title><style>body{background:var(--ui-color-canvas);color:var(--ui-color-text)}</style></head><body data-style="enterprise" data-theme="light"><main>' +
    markup +
    '</main><script type="module" src="/client.tsx"></script></body></html>'
  write('index.html', pageShell)
  await build({ ...base, build: { outDir: 'site' } })
  const server = await preview({ ...base, build: { outDir: 'site' }, preview: { host: '127.0.0.1' } })
  const engines = { chromium, firefox, webkit }
  try {
    const results = await Promise.allSettled(
      browsers.map(async (name) => {
        const browser = await engines[name].launch()
        try {
          const page = await browser.newPage()
          page.setDefaultTimeout(5000)
          const warnings = []
          page.on('pageerror', (err) => warnings.push(err.message))
          page.on('console', (message) => {
            if (['warning', 'error'].includes(message.type())) warnings.push(message.text())
          })
          await page.goto(server.resolvedUrls.local[0])
          const by = (role, text) => page.getByRole(role, { name: text, exact: typeof text === 'string' })
          const button = (text) => by('button', text)
          const click = (text) => button(text).click()
          const result = (value) => expect(page.locator('#result')).toHaveText(value)
          await expect(button('Language')).toHaveCSS('display', 'flex')
          await expect(page.locator('#sibling')).toHaveCSS('display', 'block')
          assert.equal(
            await page.evaluate(() => {
              const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
              return new Set(ids).size === ids.length
            }),
            true,
          )
          const input = page.getByLabel('Name of operator')
          await input.fill('Alex')
          await result('{"name":"Alex","notifications":false}')
          await page.evaluate(() => (document.querySelector('body').dataset.theme = 'graphite'))
          await expect(input).toBeFocused()
          await click('Language')
          await expect(page.getByLabel(/Vollständiger/)).toHaveValue('Alex')
          await click('Language')
          await by('switch', 'Notifications').click()
          await result('{"name":"Alex","notifications":true}')
          await click('Help')
          await expect(page.getByRole('tooltip')).toBeVisible()
          await page.keyboard.press('Escape')
          await expect(page.getByRole('tooltip')).toBeHidden()
          await click('Dialog')
          await expect(page.getByRole('dialog')).toBeVisible()
          await page.keyboard.press('Escape')
          await expect(page.getByRole('dialog')).toBeHidden()
          await expect(button('Dialog')).toBeFocused()
          await click('Open menu')
          await expect(by('menuitem', 'Apple')).toBeFocused()
          await click('Open menu')
          await expect(page.getByRole('menu')).toHaveCount(0)
          await button('Open menu').press('ArrowUp')
          await expect(by('menuitem', 'Cherry')).toBeFocused()
          await page.keyboard.press('Escape')
          await expect(button('Open menu')).toBeFocused()
          await click('Open menu')
          await input.click()
          await expect(page.getByRole('menu')).toHaveCount(0)
          await click('Open menu')
          await page.keyboard.press('End')
          await page.keyboard.press('Enter')
          await result('c')
          const trigger = button(/^Fruit/)
          await trigger.press('ArrowDown')
          const filter = by('combobox', 'Filter options')
          await filter.fill('Blue')
          await filter.dispatchEvent('keydown', { key: 'Enter', isComposing: true })
          await expect(filter).toBeVisible()
          await filter.press('Enter')
          await expect(trigger).toBeFocused()
          await click('Submit')
          await result('b')
          await click('Reset')
          await expect(input).toHaveValue('Anna')
          await expect(trigger).toHaveAccessibleName(/Apple/)
          const find = by('combobox', 'Find')
          await find.fill('Che')
          await expect(by('option', 'Cherry')).toBeVisible()
          await find.dispatchEvent('keydown', { key: 'Enter', isComposing: true })
          await expect(find).toHaveValue('Che')
          await find.press('Enter')
          await result('c')
          await expect(find).toHaveValue('Cherry')
          await find.fill('Bl')
          await find.press('Escape')
          await expect(find).toHaveValue('Cherry')
          await expect(find).toBeFocused()
          await find.fill('App')
          await by('option', 'Apple').click()
          await result('a')
          await expect(find).toBeFocused()
          await click('Reset')
          await expect(find).toHaveValue('')
          await by('tab', 'Files').press('ArrowRight')
          await expect(by('tab', 'Tools')).toHaveAttribute('aria-selected', 'true')
          await page.getByLabel('Increase', { exact: true }).first().click()
          await result('1')
          await by('checkbox', 'Paper').check()
          await click('amount')
          await click('amount ↑')
          await expect(by('checkbox', 'Paper')).toBeChecked()
          await click('Export CSV')
          await expect(page.locator('#result')).toContainText('Relay')
          await click('Speed')
          await result('Speed')
          await click('Scenario')
          await result('RobotScene')
          await click('Next')
          await result('1')
          await click('Add Pump')
          await result('p')
          await page.getByLabel('Title', { exact: true }).fill('Custom')
          await click('Save')
          await expect(page.getByText('Custom', { exact: true })).toBeVisible()
          await button('Row actions').press('Shift+F10')
          await expect(by('menuitem', 'Duplicate')).toBeFocused()
          await page.keyboard.press('End')
          await page.keyboard.press('Enter')
          await result('archive')
          await expect(button('Row actions')).toBeFocused()
          await button(/^Bay 1/).press('ArrowRight')
          await result('slot-2')
          await expect(button(/^Bay 2/)).toBeFocused()
          await click('Path B')
          await expect(button(/^Bay 2/)).toContainText('Path B offline')
          await click('Book')
          await expect(page.getByText('Already booked')).toBeVisible()
          await click(/^Editor, Write, inherit/)
          await page
            .locator('section')
            .filter({ has: page.getByRole('table', { name: 'Access policy' }) })
            .getByRole('button', { name: 'Apply' })
            .click()
          await page.getByLabel('Promo code').fill('SALE')
          await page
            .locator('form')
            .filter({ has: page.getByLabel('Promo code') })
            .getByRole('button', { name: 'Apply' })
            .click()
          await click('Place order')
          await click('Retry')
          await result('9')
          await expect(page.getByText('Order received')).toBeVisible()
          assert.deepEqual(warnings, [])
          console.log(name + ' browser and hydration passed')
          if (name === 'chromium') {
            await page.addScriptTag({ path: requirements.resolve('axe-core/axe.min.js') })
            const issues = await page.evaluate(
              async () =>
                (
                  await window.axe.run(document, {
                    runOnly: {
                      type: 'tag',
                      values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
                    },
                  })
                ).violations,
            )
            writeFileSync(resolve(out, 'accessibility.json'), JSON.stringify(issues, null, 2))
            await page.reload()
            await page.evaluate(() => document.fonts.ready)
            for (const width of [360, 1280]) {
              await page.setViewportSize({ width, height: 900 })
              for (const style of ['enterprise', 'minimal', 'material', 'soft', 'premium'])
                for (const theme of ['light', 'graphite', 'oled', 'paper'])
                  for (const density of ['compact', 'regular', 'relaxed']) {
                    await page.evaluate((attrs) => Object.assign(document.body.dataset, attrs), {
                      style,
                      theme,
                      density,
                    })
                    await expect(button('Nested')).toHaveCSS('min-height', '32px')
                    await expect(button('Language')).toHaveCSS(
                      'min-height',
                      { compact: '32px', regular: '40px', relaxed: '48px' }[density],
                    )
                    const overflow = await page.evaluate(
                      () => document.documentElement.scrollWidth > innerWidth,
                    )
                    assert(!overflow, [width, style, theme, density].join(' '))
                    await page.screenshot({
                      path: resolve(out, [width, style, theme, density].join('-') + '.png'),
                      animations: 'disabled',
                      fullPage: true,
                    })
                  }
            }
            assert.deepEqual(
              issues.map((issue) => issue.id),
              [],
            )
          }
        } finally {
          await browser.close()
        }
      }),
    )
    const failures = results.filter((entry) => entry.status === 'rejected')
    if (failures.length)
      throw new AggregateError(
        failures.map((entry) => entry.reason),
        'Browser verification failed',
      )
  } finally {
    await server.close()
  }
}

export async function budgets(root, out) {
  const sizes = {}
  for (const [name, limit] of Object.entries({
    Button: 66500,
    Account: 68500,
    DataGrid: 72000,
    CheckoutFlow: 73000,
  })) {
    writeFileSync(
      resolve(root, 'measure.js'),
      "import {createRoot} from 'react-dom/client';import {createElement} from 'react';import {" +
        name +
        "} from 'netaspid-ui-kit';createRoot(document.querySelector('main')).render(createElement(" +
        name +
        ',window.props))',
    )
    const { output } = await build({
      root,
      configFile: false,
      logLevel: 'error',
      build: { write: false, rollupOptions: { input: resolve(root, 'measure.js') } },
    })
    const js = output.find((item) => item.type === 'chunk')
    const css = output.find((item) => item.fileName.endsWith('.css'))
    assert(js && css)
    sizes[name] = {
      js: Buffer.byteLength(js.code),
      jsGzip: gzipSync(js.code).length,
      css: Buffer.byteLength(css.source),
      cssGzip: gzipSync(css.source).length,
      modules: Object.entries(js.modules)
        .filter(([, v]) => v.renderedLength)
        .map(([k, v]) => [k.split('node_modules/').pop(), v.renderedLength]),
    }
    assert(sizes[name].jsGzip <= limit, name)
    assert(sizes[name].cssGzip < 650000)
    if (name === 'Button') assert(!/academy|Order received|Data grid|Personal account/.test(js.code))
  }
  writeFileSync(resolve(out, 'bundles.json'), JSON.stringify(sizes, null, 2))
  assert(
    readFileSync(resolve(root, 'node_modules/netaspid-ui-kit/dist/styles.css'), 'utf8').includes(
      '.ns-button',
    ),
  )
}
