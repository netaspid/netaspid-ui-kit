import eslint from '@eslint/js'
import ts from 'typescript-eslint'

export default ts.config(
  { ignores: ['dist/**', 'node_modules/**'] },
  { files: ['**/*.{tsx,ts}'], extends: [eslint.configs.recommended, ...ts.configs.recommended] },
)
