import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Fleet management. Supply a profile with three objects and three stages. */
export type FleetValueFieldProps = CompositionProps

const definition = {
  name: 'FleetValueField',
  group: 'app-fleet',
  title: 'Baseline deviation | Fleet management',
  preset: ['unit'],
} as const

export function FleetValueFieldView(props: FleetValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
