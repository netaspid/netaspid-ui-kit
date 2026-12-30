import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Team resources. Supply a profile with three objects and three stages. */
export type SprintProjectionProps = CompositionProps

const definition = {
  name: 'SprintProjection',
  group: 'app-sprint',
  title: 'Period forecast | Team resources',
  preset: ['forecast'],
} as const

export function SprintProjectionView(props: SprintProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
