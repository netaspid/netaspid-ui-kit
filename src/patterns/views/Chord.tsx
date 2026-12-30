import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Circular connections. Override the default label through props. */
export type ChordProps = ControlProps & LabelProps

const definition = {
  name: 'Chord',
  group: 'charts',
  title: 'Circular connections',
  preset: ['chord', 'Transitions', []],
} as const

export function ChordView(props: ChordProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
