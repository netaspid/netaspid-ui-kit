import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Banking. Supply a profile with three objects and three stages. */
export type AccountRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'AccountRangeSlider',
  group: 'app-account',
  title: 'Boundaries | Banking',
  preset: ['special2'],
} as const

export function AccountRangeSliderView(props: AccountRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
