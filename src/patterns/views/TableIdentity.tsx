import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Restaurant. Supply a profile with three objects and three stages. */
export type TableIdentityProps = CompositionProps

const definition = {
  name: 'TableIdentity',
  group: 'app-table',
  title: 'Item details | Restaurant',
  preset: ['identity'],
} as const

export function TableIdentityView(props: TableIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
