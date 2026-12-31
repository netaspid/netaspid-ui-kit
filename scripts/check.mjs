import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, resolve, posix } from 'node:path'
import ts from 'typescript'
import { pathToFileURL } from 'node:url'
import { components, values, types, icons, exportsOf } from '../tests/baseline.mjs'

const read = (file) => readFileSync(file, 'utf8')
const metadata = JSON.parse(read('package.json'))
const lock = JSON.parse(read('package-lock.json'))
const forbidden =
  /\b(?:createPattern|PatternHost|mountPattern|attachShadow|shadowRoot|ShadowRoot|querySelector(?:All)?|innerHTML|outerHTML|insertAdjacentHTML|data-act)\b|dangerouslySetInnerHTML\s*[=:]/
const layers = [
  ['hooks', 'locale'],
  ['base'],
  ['controls', 'records', 'sections'],
  ['navigation', 'equipment', 'charts', 'domain'],
  ['panels'],
  ['scenes'],
]
const layer = (file) => layers.findIndex((group) => group.includes(file.split('/')[0]))
const viewHooks = new Set([
  'useState',
  'useReducer',
  'useRef',
  'useEffect',
  'useLayoutEffect',
  'useInsertionEffect',
  'useImperativeHandle',
])
const modelMethods = new Set(['sort', 'reduce', 'every', 'some', 'splice', 'forEach'])
function checkView(file) {
  function check(node) {
    const location = () =>
      file.fileName + ':' + (file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1)
    if (ts.isImportSpecifier(node) && viewHooks.has((node.propertyName ?? node.name).text))
      assert.fail('Move state and effects into a hook at ' + location())
    if (ts.isIdentifier(node) && ['document', 'window', 'navigator'].includes(node.text))
      assert.fail('Move browser access out of the view at ' + location())
    if (ts.isPropertyAccessExpression(node) && node.name.text === 'current')
      assert.fail('Read refs in a hook at ' + location())
    if (ts.isCallExpression(node)) {
      const method = node.expression.name?.text ?? node.expression.text
      if (viewHooks.has(method) || modelMethods.has(method))
        assert.fail('Move ' + method + ' out of the view at ' + location())
    }
    if (ts.isJsxAttribute(node) && /^(?:on[A-Z]|ref$)/.test(node.name.getText(file))) {
      const handler = node.initializer?.expression
      if (
        handler &&
        (ts.isFunctionExpression(handler) || (ts.isArrowFunction(handler) && ts.isBlock(handler.body)))
      )
        assert.fail('Extract the handler at ' + location())
    }
    ts.forEachChild(node, check)
  }
  check(file)
}

const sourceModules = new Map()
for (const path of readdirSync('src', { recursive: true })) {
  if (!/\.tsx?$/.test(path)) continue
  const name = path.replaceAll('\\', '/')
  const code = read(join('src', name))
  assert(!forbidden.test(code), name)
  if (name === 'index.ts') continue
  assert(layer(name) >= 0, 'Unknown module ' + name)
  const file = ts.createSourceFile(name, code, ts.ScriptTarget.Latest)
  if (name.endsWith('.tsx')) checkView(file)
  const dependencies = []
  sourceModules.set(name.replace(/\.tsx?$/, ''), dependencies)
  for (const node of file.statements) {
    if (name.endsWith('.tsx')) {
      assert(
        !ts.isInterfaceDeclaration(node) && !ts.isTypeAliasDeclaration(node),
        'Move the contract out of ' + name,
      )
      if (ts.isFunctionDeclaration(node) && /^[A-Z]/.test(node.name?.text)) {
        const parameter = node.parameters[0]?.type
        assert(!parameter || ts.isTypeReferenceNode(parameter), 'Use named props for ' + node.name.text)
      }
    }
    const source = node.moduleSpecifier?.text
    if (!source?.startsWith('.')) continue
    const target = posix.join(posix.dirname(name), source)
    const sameModule = name.split('/')[0] === target.split('/')[0]
    assert(
      layer(target) >= 0 && (sameModule || layer(target) < layer(name)),
      'Unexpected dependency ' + name + ' → ' + target,
    )
    if (!ts.isImportDeclaration(node)) continue
    assert(
      !target.endsWith('/index') && target.includes('/'),
      'Import the implementation directly in ' + name,
    )
    const clause = node.importClause
    const typeOnly =
      clause?.isTypeOnly || clause?.namedBindings?.elements?.every((specifier) => specifier.isTypeOnly)
    if (!typeOnly) dependencies.push(target)
    if (name.endsWith('/types.ts')) assert(typeOnly, 'Runtime import in ' + name)
  }
}
function checkCycles(name, stack = new Set()) {
  assert(!stack.has(name), 'Circular import ' + [...stack, name].join(' → '))
  if (!sourceModules.has(name)) return
  stack.add(name)
  for (const dependency of sourceModules.get(name)) checkCycles(dependency, stack)
  stack.delete(name)
  sourceModules.delete(name)
}
for (const name of sourceModules.keys()) checkCycles(name)

export async function inspect(root, report) {
  const pkg = JSON.parse(read(join(root, 'package.json')))
  assert.equal(pkg.name, 'netaspid-ui-kit')
  assert.equal(pkg.version, metadata.version)
  assert.equal(pkg.version, lock.version)
  assert.equal(pkg.version, lock.packages[''].version)
  assert.equal(pkg.license, 'MIT')
  assert.equal(pkg.peerDependencies.react, '^19.0.0')
  assert.deepEqual(pkg.exports, metadata.exports)
  assert.deepEqual(pkg.sideEffects, ['**/*.css', './dist/browser.js'])
  const api = await import(pathToFileURL(resolve(root, 'dist/index.js')).href)
  assert.deepEqual(Object.keys(api).sort(), values)
  const entry = read(join(root, 'dist/index.d.ts'))
  const dts = [...entry.matchAll(/export \* from ['"]\.\/(\w+)\/index\.js['"]/g)]
    .map(([, group]) => read(join(root, 'dist', group, 'index.d.ts')))
    .join('\n')
  assert.deepEqual(exportsOf(dts), values)
  const declared = exportsOf(dts, true)
  assert.equal(new Set(declared).size, declared.length)
  assert.deepEqual(
    types.filter((type) => !declared.includes(type)),
    [],
  )
  assert.deepEqual(
    [...read(join(root, 'dist/base/icons/iconNames.d.ts')).matchAll(/['"]([^'"]+)['"]/g)]
      .map((m) => m[1])
      .sort(),
    icons,
  )
  for (const name of readdirSync(join(root, 'dist'), { recursive: true })) {
    if (!/\.(?:ts|js)$/.test(name)) continue
    const code = read(join(root, 'dist', name))
    assert(!forbidden.test(code), name)
    assert(!code.includes('/patterns/'), name)
    if (name.endsWith('.d.ts')) {
      for (const [, specifier] of code.matchAll(/(?:from\s+|import\()["'](\.{1,2}(?:\/[^'"]+)?)['"]/g)) {
        const target = resolve(root, 'dist', name, '..', specifier.replace(/\.js$/, '.d.ts'))
        assert(
          specifier.endsWith('.js') && existsSync(target),
          'Unresolved declaration import ' + specifier + ' in ' + name,
        )
      }
    }
  }
  const styles = read(join(root, 'dist/styles.css'))
  for (const key of [
    'enterprise',
    'minimal',
    'material',
    'soft',
    'premium',
    'graphite',
    'light',
    'oled',
    'paper',
    'compact',
    'regular',
    'relaxed',
    'IBM Plex Sans',
    'Montserrat',
  ])
    assert(styles.includes(key), key)
  assert.equal((styles.match(/@font-face/g) ?? []).length, 4)
  assert(read(join(root, 'LICENSE')).includes('MIT'))
  for (const font of ['ibm-plex-sans', 'montserrat'])
    assert(read(join(root, 'src/assets/fonts', font, 'OFL.txt')).includes('SIL OPEN FONT LICENSE'))
  const guide = read(join(root, 'docs/migration.md'))
  const docs = [...guide.matchAll(/^\| \[([^\]]+)\]\(([^)]+)\) \| .+? \| .+? \| (.+?) \|$/gm)]
  assert.deepEqual(docs.map((m) => m[1]).sort(), components)
  const reference = read(join(root, 'docs/README.md'))
  for (const [, name, path, ,] of docs) {
    const page = read(join(root, 'docs', path))
    assert(reference.includes('[' + name + '](' + path + ')'), name)
    assert(page.includes("from 'netaspid-ui-kit'") && page.includes('<' + name), path)
    assert(!page.includes("from '../src"), path)
  }
  if (report) {
    assert(report.success)
    const completed = report.testResults.flatMap((file) => file.assertionResults)
    assert(completed.every((test) => test.status === 'passed'))
    const ids = completed
      .map((test) => test.title)
      .filter((id) => /^(base|controls|charts|domain|records|views)\//.test(id))
    assert.deepEqual(ids.map((id) => id.split('/')[1]).sort(), components)
    assert.deepEqual(docs.map((m) => m[3]).sort(), components.map((key) => key + 'Props').sort())
  }
  const changelog = read(join(root, 'CHANGELOG.md'))
  assert(changelog.includes('## ' + pkg.version))
  console.log(
    components.length + ' components, ' + types.length + ' original types, ' + icons.length + ' icons',
  )
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  assert(existsSync('dist/index.js'), 'Build the package first')
  await inspect('.')
}
