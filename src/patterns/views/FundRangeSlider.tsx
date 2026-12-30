import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Charity. Supply a profile with three objects and three stages. */
export type FundRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'FundRangeSlider',
  group: 'app-fund',
  title: 'Boundaries | Charity',
  preset: ['special2'],
} as const

export function FundRangeSliderView(props: FundRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
