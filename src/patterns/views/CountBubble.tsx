import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Counter report. Override the default label and options through props. */
export type CountBubbleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CountBubble',
  group: 'basic',
  title: 'Counter report',
  preset: ['badge', 'Notifications', ['bell']],
} as const

export function CountBubbleView(props: CountBubbleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
