import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Icon with a sign. Override the default label and options through props. */
export type SymbolClusterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SymbolCluster',
  group: 'basic',
  title: 'Icon with a sign',
  preset: ['glyph', 'Verified', ['shield', 'check']],
} as const

export function SymbolClusterView(props: SymbolClusterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
