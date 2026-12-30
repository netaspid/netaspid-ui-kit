import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Value intervals. Override the default label through props. */
export type RangeBarsProps = ControlProps & LabelProps

const definition = {
  name: 'RangeBars',
  group: 'charts',
  title: 'Value intervals',
  preset: ['intervals', 'Temperature', []],
} as const

export function RangeBarsView(props: RangeBarsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
