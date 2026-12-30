import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Key sequences. Override the default label and options through props. */
export type KbdSequenceProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'KbdSequence',
  group: 'basic',
  title: 'Key sequences',
  preset: ['key', 'Getting to the task', ['G', 'T']],
} as const

export function KbdSequenceView(props: KbdSequenceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
