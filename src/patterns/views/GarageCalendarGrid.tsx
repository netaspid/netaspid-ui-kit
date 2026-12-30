import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Autoservice. Supply a profile with three objects and three stages. */
export type GarageCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'GarageCalendarGrid',
  group: 'app-garage',
  title: 'Calendar | Autoservice',
  preset: ['special1'],
} as const

export function GarageCalendarGridView(props: GarageCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
