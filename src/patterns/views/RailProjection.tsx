import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / The railway. Supply a profile with three objects and three stages. */
export type RailProjectionProps = CompositionProps

const definition = {
  name: 'RailProjection',
  group: 'app-rail',
  title: 'Period forecast | The railway',
  preset: ['forecast'],
} as const

export function RailProjectionView(props: RailProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
