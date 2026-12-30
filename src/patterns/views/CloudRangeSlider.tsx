import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'CloudRangeSlider',
  group: 'app-cloud',
  title: 'Boundaries | Cloud resources',
  preset: ['special2'],
} as const

export function CloudRangeSliderView(props: CloudRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
