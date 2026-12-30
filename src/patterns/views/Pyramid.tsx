import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Pyramid. Override the default label through props. */
export type PyramidProps = ControlProps & LabelProps

const definition = {
  name: 'Pyramid',
  group: 'charts',
  title: 'Pyramid',
  preset: ['pyramid', 'Levels', []],
} as const

export function PyramidView(props: PyramidProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
