import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Sports clubs. Supply a profile with three objects and three stages. */
export type SportCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'SportCalendarGrid',
  group: 'app-sport',
  title: 'Calendar | Sports clubs',
  preset: ['special1'],
} as const

export function SportCalendarGridView(props: SportCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
