import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Salons and services. Supply a profile with three objects and three stages. */
export type SalonShareProps = CompositionProps

const definition = {
  name: 'SalonShare',
  group: 'app-salon',
  title: 'Metric breakdown | Salons and services',
  preset: ['split'],
} as const

export function SalonShareView(props: SalonShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
