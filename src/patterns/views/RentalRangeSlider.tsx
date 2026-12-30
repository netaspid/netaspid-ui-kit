import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'RentalRangeSlider',
  group: 'app-rental',
  title: 'Boundaries | Rental of equipment',
  preset: ['special2'],
} as const

export function RentalRangeSliderView(props: RentalRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
