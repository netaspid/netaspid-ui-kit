import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / The power grid. Supply a profile with three objects and three stages. */
export type GridSelectionTotalProps = CompositionProps

const definition = {
  name: 'GridSelectionTotal',
  group: 'app-grid',
  title: 'Selection total | The power grid',
  preset: ['sum'],
} as const

export function GridSelectionTotalView(props: GridSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
