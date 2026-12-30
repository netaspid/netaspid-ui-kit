import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Salons and services. Supply a profile with three objects and three stages. */
export type SalonValueFieldProps = CompositionProps

const definition = {
  name: 'SalonValueField',
  group: 'app-salon',
  title: 'Baseline deviation | Salons and services',
  preset: ['unit'],
} as const

export function SalonValueFieldView(props: SalonValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
