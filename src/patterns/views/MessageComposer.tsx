import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Editor of the communication. Override the default label and options through props. */
export type MessageComposerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MessageComposer',
  group: 'patterns',
  title: 'Editor of the communication',
  preset: ['mention', 'Team', ['Mira', 'Peter', 'Yang']],
} as const

export function MessageComposerView(props: MessageComposerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
