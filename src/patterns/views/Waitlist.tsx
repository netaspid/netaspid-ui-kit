import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Waiting list. Override the default label and options through props. */
export type WaitlistProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Waitlist',
  group: 'patterns',
  title: 'Waiting list',
  preset: ['queue', 'Places', ['Group A', 'Group B', 'Group C']],
} as const

export function WaitlistView(props: WaitlistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
