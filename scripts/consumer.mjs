import { execFileSync } from 'node:child_process'
import { cpSync, writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { components } from '../tests/baseline.mjs'
import { gallery } from '../tests/consumer/gallery.mjs'
import { browserSuite, budgets } from '../tests/consumer/browser.mjs'
import { inspect } from './check.mjs'
import assert from 'node:assert/strict'

const read = (file) => readFileSync(file, 'utf8')
export function run(directory, exe, ...args) {
  const cmd = exe === 'npm' ? process.env.npm_execpath : exe
  assert(cmd, 'Run through npm')
  execFileSync(process.execPath, [cmd, ...args], { cwd: directory, stdio: 'inherit' })
}

export async function consumer(archive, out, report) {
  const lock = JSON.parse(read('package-lock.json'))
  const deps = Object.fromEntries(
    ['react', 'react-dom', '@types/react', '@types/react-dom', 'typescript', 'vite', 'axe-core'].map(
      (name) => [name, lock.packages['node_modules/' + name].version],
    ),
  )
  for (const name of ['server', 'browser']) {
    const dir = join(out, name)
    mkdirSync(dir, { recursive: true })
    writeFileSync(
      join(dir, 'package.json'),
      JSON.stringify({ name: 'sample-' + name, private: true, type: 'module', dependencies: deps }),
    )
    run(dir, 'npm', 'install', '--no-fund', '--no-audit', '--ignore-scripts', archive)
    const pkg = join(dir, 'node_modules/netaspid-ui-kit')
    const tsc = join(dir, 'node_modules/typescript/bin/tsc')
    const compile = [
      '--strict',
      '--jsx',
      'react-jsx',
      '--target',
      'ES2022',
      '--module',
      'NodeNext',
      '--moduleResolution',
      'NodeNext',
    ]
    for (const entry of ['App', 'client', 'server'])
      cpSync('tests/consumer/' + entry + '.tsx', join(dir, entry + '.tsx'))
    run(dir, tsc, ...compile, '--outDir', 'compiled', 'server.tsx', 'client.tsx')
    if (name === 'server') {
      await inspect(pkg, report)
      const server = await import(pathToFileURL(join(dir, 'compiled/server.js')).href)
      assert(server.markup.includes('Anna') && server.markup.includes('Paper'))
      const docs = join(dir, 'examples')
      mkdirSync(docs, { recursive: true })
      const contracts = [
        "import type * as Kit from 'netaspid-ui-kit'",
        "import type { ComponentProps } from 'react'",
        'type Match<A,B> = [A,B,keyof A,keyof B] extends [B,A,keyof B,keyof A] ? true : false',
        'type Assert<T extends true> = T',
        ...components.map(
          (key) => `type ${key}Contract = Assert<Match<Kit.${key}Props,ComponentProps<typeof Kit.${key}>>>`,
        ),
      ]
      writeFileSync(join(docs, 'contracts.ts'), contracts.join('\n'))
      for (const path of [
        'README.md',
        'docs/localization.md',
        ...components.map((key) => (key === 'Button' ? 'docs/Button.md' : 'docs/components/' + key + '.md')),
      ]) {
        const page = read(join(pkg, path))
        const snippets = [...page.matchAll(/```tsx\r?\n([\s\S]*?)```/g)]
        assert(snippets.length, path)
        for (const [index, match] of snippets.entries()) {
          assert(!/\bany\b|from ['"]\.{1,2}\//.test(match[1]), path)
          writeFileSync(join(docs, path.replaceAll('/', '-') + '-' + index + '.tsx'), match[1])
        }
      }
      writeFileSync(
        join(dir, 'tsconfig.json'),
        JSON.stringify({
          compilerOptions: {
            strict: true,
            noEmit: true,
            jsx: 'react-jsx',
            target: 'ES2022',
            module: 'ESNext',
            moduleResolution: 'Bundler',
          },
          include: ['examples'],
        }),
      )
      run(dir, tsc, '--pretty', 'false')
      console.log('Server, declarations and documentation passed')
      await gallery(dir, out)
    } else {
      await budgets(dir, out)
      await browserSuite(dir, out)
      writeFileSync(join(dir, 'explicit.js'), "import 'netaspid-ui-kit/styles.css'")
      const { build } = await import('vite')
      const result = await build({
        root: dir,
        configFile: false,
        logLevel: 'error',
        build: { write: false, rollupOptions: { input: join(dir, 'explicit.js') } },
      })
      assert(
        result.output.some((asset) => asset.fileName.endsWith('.css') && asset.source.includes('.ns-button')),
      )
    }
  }
}

if (pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const archive = resolve(process.argv[2])
  assert(existsSync(archive))
  await consumer(archive, resolve(process.argv[3]))
}
