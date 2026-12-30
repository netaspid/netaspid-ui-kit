import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Residue of goods. Override the default label and options through props. */
export type StockLevelProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'StockLevel',
  group: 'shop',
  title: 'Residue of goods',
  preset: ['ring', 'In the warehouse', ['23', '%']],
} as const

export function StockLevelView(props: StockLevelProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
