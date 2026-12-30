import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Indefinite duration. Override the default label and options through props. */
export type IndeterminateProgressProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'IndeterminateProgress',
  group: 'feedback',
  title: 'Indefinite duration',
  preset: ['busy', 'Look for updates', ['search']],
} as const

export function IndeterminateProgressView(props: IndeterminateProgressProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
