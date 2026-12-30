import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Salons and services. Supply a profile with three objects and three stages. */
export type SalonChecklistProps = CompositionProps

const definition = {
  name: 'SalonChecklist',
  group: 'app-salon',
  title: 'Completeness check | Salons and services',
  preset: ['quality'],
} as const

export function SalonChecklistView(props: SalonChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
