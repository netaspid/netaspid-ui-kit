import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Group of flags. Override the default label and options through props. */
export type ToggleGroupProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ToggleGroup',
  group: 'basic',
  title: 'Group of flags',
  preset: ['multi', 'Channels', ['Mail', 'Chat', 'SMS']],
} as const

export function ToggleGroupView(props: ToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
