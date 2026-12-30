import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Procurement. Supply a profile with three objects and three stages. */
export type SupplyRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupplyRangeSlider',
  group: 'app-supply',
  title: 'Boundaries | Procurement',
  preset: ['special2'],
} as const

export function SupplyRangeSliderView(props: SupplyRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
