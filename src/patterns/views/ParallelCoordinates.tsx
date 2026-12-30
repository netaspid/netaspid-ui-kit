import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Parallel axes. Override the default label through props. */
export type ParallelCoordinatesProps = ControlProps & LabelProps

const definition = {
  name: 'ParallelCoordinates',
  group: 'charts',
  title: 'Parallel axes',
  preset: ['parallel', 'Signs', []],
} as const

export function ParallelCoordinatesView(props: ParallelCoordinatesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
