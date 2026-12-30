import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Team resources. Supply a profile with three objects and three stages. */
export type SprintValueFieldProps = CompositionProps

const definition = {
  name: 'SprintValueField',
  group: 'app-sprint',
  title: 'Baseline deviation | Team resources',
  preset: ['unit'],
} as const

export function SprintValueFieldView(props: SprintValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
