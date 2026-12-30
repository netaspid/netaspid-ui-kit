import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Restaurant. Supply a profile with three objects and three stages. */
export type TableStatusActionProps = CompositionProps

const definition = {
  name: 'TableStatusAction',
  group: 'app-table',
  title: 'Status action | Restaurant',
  preset: ['action'],
} as const

export function TableStatusActionView(props: TableStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
