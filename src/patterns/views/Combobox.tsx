import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Search field of choice. Override the default label and options through props. */
export type ComboboxProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Combobox',
  group: 'forms',
  title: 'Search field of choice',
  preset: ['select', 'Project', ['Sphere', 'Lighthouse', 'Vertical', 'Quartz']],
} as const

export function ComboboxView(props: ComboboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
