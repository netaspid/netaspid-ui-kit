import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Group comparison. Override the default label through props. */
export type PopulationMirrorProps = ControlProps & LabelProps

const definition = {
  name: 'PopulationMirror',
  group: 'charts',
  title: 'Group comparison',
  preset: ['mirror', 'Audience', []],
} as const

export function PopulationMirrorView(props: PopulationMirrorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
