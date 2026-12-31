import { execFileSync } from 'node:child_process'
import { appendFileSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, join } from 'node:path'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { run, consumer } from './consumer.mjs'
import { inspect } from './check.mjs'

const read = (path) => readFileSync(path, 'utf8')
const parent = resolve(process.env.VERIFY_DIR || tmpdir())
assert(!parent.startsWith(process.cwd()), 'Choose a verification directory outside the checkout')
mkdirSync(parent, { recursive: true })
const out = mkdtempSync(join(parent, 'kit-'))
console.log(out)
const { name, version } = JSON.parse(read('package.json'))
const file = name + '-' + version + '.tgz'
const archive = join(out, file)
const results = join(out, 'tests.json')
const supplied = process.argv[2]
run('.', 'npm', 'run', 'typecheck')
run('.', 'npm', 'run', 'lint')
run('.', 'tests/migrate.mjs')
run(
  '.',
  'node_modules/vitest/vitest.mjs',
  'run',
  '--reporter=default',
  '--reporter=json',
  '--outputFile.json=' + results,
)
run('.', 'npm', 'run', 'build')
const report = JSON.parse(read(results))
await inspect('.', report)
if (supplied) {
  const { copyFileSync } = await import('node:fs')
  assert.equal(resolve(supplied), resolve(supplied, '..', file))
  copyFileSync(supplied, archive)
} else {
  run('.', 'npm', 'pack', '--ignore-scripts', '--silent', '--pack-destination', out)
}
const files = execFileSync('tar', ['-tzf', file], { cwd: out, encoding: 'utf8' }).trim().split(/\r?\n/)
assert.equal(new Set(files).size, files.length)
for (const entry of files) {
  assert(!entry.includes('..') && !entry.includes('\\'), entry)
  assert(
    /^package\/(?:(?:LICENSE|package\.json|CHANGELOG\.md|README\.md)|dist\/(?:(?:browser|index)\.js|styles\.css|[\w/-]+\.d\.ts)|docs\/(?:components\/)?[\w-]+\.md|src\/assets\/fonts\/(?:ibm-plex-sans|montserrat)\/OFL\.txt)$/.test(
      entry,
    ),
    entry,
  )
}
const integrity = 'sha512-' + createHash('sha512').update(readFileSync(archive)).digest('base64')
console.log(file, integrity)
writeFileSync(join(out, 'archive.json'), JSON.stringify({ name, version, integrity, files }, null, 2))
await consumer(archive, out, report)
assert.equal('sha512-' + createHash('sha512').update(readFileSync(archive)).digest('base64'), integrity)
if (process.env.GITHUB_OUTPUT)
  appendFileSync(process.env.GITHUB_OUTPUT, 'archive=' + archive + '\nintegrity=' + integrity + '\n')
console.log('Verified', archive)
