import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / The railway. Supply a profile with three objects and three stages. */
export type RailSelectionTotalProps = CompositionProps

const definition = {
  name: 'RailSelectionTotal',
  group: 'app-rail',
  title: 'Selection total | The railway',
  preset: ['sum'],
} as const

export function RailSelectionTotalView(props: RailSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
