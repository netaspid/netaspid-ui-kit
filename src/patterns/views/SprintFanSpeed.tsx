import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Team resources. Supply a profile with three objects and three stages. */
export type SprintFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'SprintFanSpeed',
  group: 'app-sprint',
  title: 'Regulator | Team resources',
  preset: ['special4'],
} as const

export function SprintFanSpeedView(props: SprintFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
