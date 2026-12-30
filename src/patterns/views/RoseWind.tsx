import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** The wind rose. Override the default label through props. */
export type RoseWindProps = ControlProps & LabelProps

const definition = {
  name: 'RoseWind',
  group: 'charts',
  title: 'The wind rose',
  preset: ['rose', 'Direction', []],
} as const

export function RoseWindView(props: RoseWindProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
