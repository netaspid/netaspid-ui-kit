import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / The railway. Supply a profile with three objects and three stages. */
export type RailShareProps = CompositionProps

const definition = {
  name: 'RailShare',
  group: 'app-rail',
  title: 'Metric breakdown | The railway',
  preset: ['split'],
} as const

export function RailShareView(props: RailShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
