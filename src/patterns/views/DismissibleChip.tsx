import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Removable marker. Override the default label and options through props. */
export type DismissibleChipProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DismissibleChip',
  group: 'basic',
  title: 'Removable marker',
  preset: ['tags', 'Tags', ['Design', 'Analytics', 'Brand brand']],
} as const

export function DismissibleChipView(props: DismissibleChipProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
