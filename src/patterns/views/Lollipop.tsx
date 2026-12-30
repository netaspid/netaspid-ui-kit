import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Lines with points. Override the default label through props. */
export type LollipopProps = ControlProps & LabelProps

const definition = {
  name: 'Lollipop',
  group: 'charts',
  title: 'Lines with points',
  preset: ['lollipop', 'Plazas', []],
} as const

export function LollipopView(props: LollipopProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
