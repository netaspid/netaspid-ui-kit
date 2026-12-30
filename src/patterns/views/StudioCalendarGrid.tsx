import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Photo studios. Supply a profile with three objects and three stages. */
export type StudioCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'StudioCalendarGrid',
  group: 'app-studio',
  title: 'Calendar | Photo studios',
  preset: ['special1'],
} as const

export function StudioCalendarGridView(props: StudioCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
