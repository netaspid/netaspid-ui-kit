import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Media planning. Supply a profile with three objects and three stages. */
export type MediaRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'MediaRangeSlider',
  group: 'app-media',
  title: 'Boundaries | Media planning',
  preset: ['special2'],
} as const

export function MediaRangeSliderView(props: MediaRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
