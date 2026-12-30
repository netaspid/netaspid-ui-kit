import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Team resources. Supply a profile with three objects and three stages. */
export type SprintSelectionTotalProps = CompositionProps

const definition = {
  name: 'SprintSelectionTotal',
  group: 'app-sprint',
  title: 'Selection total | Team resources',
  preset: ['sum'],
} as const

export function SprintSelectionTotalView(props: SprintSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
