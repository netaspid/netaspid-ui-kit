import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Proposal for updating. Override the default label and options through props. */
export type UpdatePromptProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'UpdatePrompt',
  group: 'os',
  title: 'Proposal for updating',
  preset: ['banner', 'Version 3.2 ready', ['download']],
} as const

export function UpdatePromptView(props: UpdatePromptProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
