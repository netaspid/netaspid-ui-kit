import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choice of regime. Override the default label and options through props. */
export type ChoicePillProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ChoicePill',
  group: 'forms',
  title: 'Choice of regime',
  preset: ['choice', 'Availability', ['Online', 'Busy', 'Moved away']],
} as const

export function ChoicePillView(props: ChoicePillProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
