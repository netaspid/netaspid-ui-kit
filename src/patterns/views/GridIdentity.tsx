import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / The power grid. Supply a profile with three objects and three stages. */
export type GridIdentityProps = CompositionProps

const definition = {
  name: 'GridIdentity',
  group: 'app-grid',
  title: 'Item details | The power grid',
  preset: ['identity'],
} as const

export function GridIdentityView(props: GridIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
