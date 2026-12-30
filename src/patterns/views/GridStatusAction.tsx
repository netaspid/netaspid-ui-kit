import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / The power grid. Supply a profile with three objects and three stages. */
export type GridStatusActionProps = CompositionProps

const definition = {
  name: 'GridStatusAction',
  group: 'app-grid',
  title: 'Status action | The power grid',
  preset: ['action'],
} as const

export function GridStatusActionView(props: GridStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
