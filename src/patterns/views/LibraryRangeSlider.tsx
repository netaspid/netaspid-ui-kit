import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Boundaries / Library. Supply a profile with three objects and three stages. */
export type LibraryRangeSliderProps = CompositionProps & NavigationProps

const definition = {
  name: 'LibraryRangeSlider',
  group: 'app-library',
  title: 'Boundaries | Library',
  preset: ['special2'],
} as const

export function LibraryRangeSliderView(props: LibraryRangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
