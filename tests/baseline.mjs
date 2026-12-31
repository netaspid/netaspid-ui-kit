import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

const source = (path) =>
  execFileSync('git', ['show', 'f17f86cea81dccafcfc02db5b72154a7c54d9b63:' + path], { encoding: 'utf8' })
const api = source('src/index.ts')
export function exportsOf(code, types = false) {
  return [...code.matchAll(/export (type )?\{([^}]+)\}/g)]
    .filter((match) => Boolean(match[1]) === types)
    .flatMap((match) =>
      match[2]
        .split(',')
        .map((s) =>
          s
            .trim()
            .split(/\s+as\s+/)
            .at(-1),
        )
        .filter(Boolean),
    )
    .concat(types ? [...code.matchAll(/export (?:type|interface) (\w+)/g)].map((m) => m[1]) : [])
    .sort()
}
export const values = exportsOf(api)
export const components = values.filter((key) => !['LocaleProvider', 'useLocale'].includes(key))
export const types = exportsOf(api, true)
export const icons = [...source('src/iconNames.ts').matchAll(/'([^']+)'/g)].map((m) => m[1]).sort()
assert.deepEqual([components.length, types.length, icons.length], [2579, 2594, 768])
