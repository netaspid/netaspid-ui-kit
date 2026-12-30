import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Team resources. Supply a profile with three objects and three stages. */
export type SprintStatusActionProps = CompositionProps

const definition = {
  name: 'SprintStatusAction',
  group: 'app-sprint',
  title: 'Status action | Team resources',
  preset: ['action'],
} as const

export function SprintStatusActionView(props: SprintStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
