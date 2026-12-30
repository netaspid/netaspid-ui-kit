import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Polar sectors. Override the default label through props. */
export type PolarAreaProps = ControlProps & LabelProps

const definition = {
  name: 'PolarArea',
  group: 'charts',
  title: 'Polar sectors',
  preset: ['polar', 'Demand', []],
} as const

export function PolarAreaView(props: PolarAreaProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
