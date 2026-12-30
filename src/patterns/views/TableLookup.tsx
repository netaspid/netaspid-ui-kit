import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Restaurant. Supply a profile with three objects and three stages. */
export type TableLookupProps = CompositionProps

const definition = {
  name: 'TableLookup',
  group: 'app-table',
  title: 'Item lookup | Restaurant',
  preset: ['finder'],
} as const

export function TableLookupView(props: TableLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
