import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

for (const name of readdirSync('dist', { recursive: true })) {
  if (!name.endsWith('.d.ts')) continue
  const path = join('dist', name)
  const source = readFileSync(path, 'utf8')
  writeFileSync(
    path,
    source.replace(
      /((?:from\s+|import\()["']\.\.?\/[^'"]+)(["'])/g,
      (_, specifier, quote) => specifier + (specifier.endsWith('.js') ? '' : '.js') + quote,
    ),
  )
}
