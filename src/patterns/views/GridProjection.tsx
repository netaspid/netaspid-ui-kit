import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / The power grid. Supply a profile with three objects and three stages. */
export type GridProjectionProps = CompositionProps

const definition = {
  name: 'GridProjection',
  group: 'app-grid',
  title: 'Period forecast | The power grid',
  preset: ['forecast'],
} as const

export function GridProjectionView(props: GridProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
