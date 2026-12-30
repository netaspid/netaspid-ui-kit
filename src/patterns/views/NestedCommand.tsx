import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Intentional actions. Override the default label and options through props. */
export type NestedCommandProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'NestedCommand',
  group: 'navigation',
  title: 'Intentional actions',
  preset: ['menu', 'Add', ['Page', 'Reference', 'Section']],
} as const

export function NestedCommandView(props: NestedCommandProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
