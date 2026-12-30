import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Team resources. Supply a profile with three objects and three stages. */
export type SprintChangesProps = CompositionProps

const definition = {
  name: 'SprintChanges',
  group: 'app-sprint',
  title: 'Change preview | Team resources',
  preset: ['audit'],
} as const

export function SprintChangesView(props: SprintChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
