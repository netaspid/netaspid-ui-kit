import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Highlighted quote. Override the default label through props. */
export type PullQuoteProps = ControlProps & LabelProps

const definition = {
  name: 'PullQuote',
  group: 'web',
  title: 'Highlighted quote',
  preset: ['quote', 'Good navigation helps to see the city through the eyes of a pedestrian.', []],
} as const

export function PullQuoteView(props: PullQuoteProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
