import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Team resources. Supply a profile with three objects and three stages. */
export type SprintThresholdProps = CompositionProps

const definition = {
  name: 'SprintThreshold',
  group: 'app-sprint',
  title: 'Threshold check | Team resources',
  preset: ['limit'],
} as const

export function SprintThresholdView(props: SprintThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
