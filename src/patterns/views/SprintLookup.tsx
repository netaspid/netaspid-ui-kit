import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Team resources. Supply a profile with three objects and three stages. */
export type SprintLookupProps = CompositionProps

const definition = {
  name: 'SprintLookup',
  group: 'app-sprint',
  title: 'Item lookup | Team resources',
  preset: ['finder'],
} as const

export function SprintLookupView(props: SprintLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
