import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / The power grid. Supply a profile with three objects and three stages. */
export type GridLookupProps = CompositionProps

const definition = {
  name: 'GridLookup',
  group: 'app-grid',
  title: 'Item lookup | The power grid',
  preset: ['finder'],
} as const

export function GridLookupView(props: GridLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
