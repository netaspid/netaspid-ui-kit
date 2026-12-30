import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Solar power. Supply a profile with three objects and three stages. */
export type SolarValueFieldProps = CompositionProps

const definition = {
  name: 'SolarValueField',
  group: 'app-solar',
  title: 'Baseline deviation | Solar power',
  preset: ['unit'],
} as const

export function SolarValueFieldView(props: SolarValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
