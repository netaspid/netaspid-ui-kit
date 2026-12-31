import ts from 'typescript'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const quantities = new Set([
  'CounterButton',
  'QuantityStepper',
  'CapacityPicker',
  'AddToBasket',
  'StepperButton',
])
const toggles = new Set(['ToggleButton', 'WishlistButton', 'OutletTile'])

export function migrate(source) {
  const file = ts.createSourceFile('view.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  if (file.parseDiagnostics.length) throw Error('Invalid TSX input')
  const bindings = new Map()
  const edits = []
  for (const statement of file.statements) {
    if (!ts.isImportDeclaration(statement) || statement.moduleSpecifier.text !== 'netaspid-ui-kit') continue
    const clause = statement.importClause
    const named = clause?.namedBindings
    if (!named || clause.isTypeOnly || !ts.isNamedImports(named)) continue
    for (const entry of named.elements) {
      const imported = (entry.propertyName ?? entry.name).text
      if (!entry.isTypeOnly && (quantities.has(imported) || toggles.has(imported)))
        bindings.set(entry.name.text, quantities.has(imported) ? 'q' : 'x')
    }
  }
  function visit(node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const key = bindings.get(node.tagName.getText(file))
      const attrs = node.attributes.properties
      if (
        !key ||
        attrs.some(
          (attr) =>
            ts.isJsxSpreadAttribute(attr) || ['value', 'defaultValue'].includes(attr.name.getText(file)),
        )
      )
        return
      const initial = attrs.find((attr) => attr.name.getText(file) === 'initialState')
      const expr = initial?.initializer?.expression
      if (!expr || !ts.isObjectLiteralExpression(expr) || expr.properties.length !== 1) return
      const property = expr.properties[0]
      if (!ts.isPropertyAssignment(property) || property.name.getText(file) !== key) return
      const literal = property.initializer
      if (
        key === 'q'
          ? !ts.isNumericLiteral(literal)
          : ![ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword].includes(literal.kind)
      )
        return
      edits.push([initial.getStart(file), initial.getEnd(), 'defaultValue={' + literal.getText(file) + '}'])
    }
    ts.forEachChild(node, visit)
  }
  ts.forEachChild(file, visit)
  for (const [start, end, text] of edits.reverse()) source = source.slice(0, start) + text + source.slice(end)
  return source
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url)
  process.stdout.write(migrate(readFileSync(process.argv[2], 'utf8')))
