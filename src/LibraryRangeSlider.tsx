import { createPattern } from './patterns/Pattern'
import { LibraryRangeSliderView } from './patterns/views/LibraryRangeSlider'

export type { LibraryRangeSliderProps } from './patterns/views/LibraryRangeSlider'

/** Boundaries / Library. */
export const LibraryRangeSlider = createPattern(LibraryRangeSliderView)
