import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Salons and services. Supply a profile with three objects and three stages. */
export type SalonCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'SalonCalendarGrid',
  group: 'app-salon',
  title: 'Calendar | Salons and services',
  preset: ['special1'],
} as const

export function SalonCalendarGridView(props: SalonCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
