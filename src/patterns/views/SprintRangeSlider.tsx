import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Team resources. Supply a profile with three objects and three stages. */
export type SprintRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'SprintRangeSlider',
  group: 'app-sprint',
  title: 'Boundaries | Team resources',
  preset: ['special2'],
} as const

export function SprintRangeSliderView(props: SprintRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
