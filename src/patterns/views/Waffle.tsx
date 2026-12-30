import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Cellular lobe. Override the default label through props. */
export type WaffleProps = ControlProps & LabelProps

const definition = {
  name: 'Waffle',
  group: 'charts',
  title: 'Cellular lobe',
  preset: ['waffle', 'Conversion', []],
} as const

export function WaffleView(props: WaffleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
