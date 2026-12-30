import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Time limit for the proposal. Override the default label and options through props. */
export type OfferTimerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'OfferTimer',
  group: 'landing',
  title: 'Time limit for the proposal',
  preset: ['ring', 'There’s time left', ['68', '%']],
} as const

export function OfferTimerView(props: OfferTimerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
