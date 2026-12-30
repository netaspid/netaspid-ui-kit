import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'LicenseRangeSlider',
  group: 'app-license',
  title: 'Boundaries | Subscriptions and licences',
  preset: ['special2'],
} as const

export function LicenseRangeSliderView(props: LicenseRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
