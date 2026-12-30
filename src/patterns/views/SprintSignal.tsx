import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Team resources. Supply a profile with three objects and three stages. */
export type SprintSignalProps = CompositionProps

const definition = {
  name: 'SprintSignal',
  group: 'app-sprint',
  title: 'Analytics dashboard | Team resources',
  preset: ['trend'],
} as const

export function SprintSignalView(props: SprintSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
