import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Team resources. Supply a profile with three objects and three stages. */
export type SprintPairProps = CompositionProps

const definition = {
  name: 'SprintPair',
  group: 'app-sprint',
  title: 'Record comparison | Team resources',
  preset: ['compare'],
} as const

export function SprintPairView(props: SprintPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
