import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / The power grid. Supply a profile with three objects and three stages. */
export type GridShareProps = CompositionProps

const definition = {
  name: 'GridShare',
  group: 'app-grid',
  title: 'Metric breakdown | The power grid',
  preset: ['split'],
} as const

export function GridShareView(props: GridShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
