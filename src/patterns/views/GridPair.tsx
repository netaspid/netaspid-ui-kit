import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / The power grid. Supply a profile with three objects and three stages. */
export type GridPairProps = CompositionProps

const definition = {
  name: 'GridPair',
  group: 'app-grid',
  title: 'Record comparison | The power grid',
  preset: ['compare'],
} as const

export function GridPairView(props: GridPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
