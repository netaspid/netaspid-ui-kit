import { createPattern } from './patterns/Pattern'
import { MediaRangeSliderView } from './patterns/views/MediaRangeSlider'

export type { MediaRangeSliderProps } from './patterns/views/MediaRangeSlider'

/** Boundaries / Media planning. */
export const MediaRangeSlider = createPattern(MediaRangeSliderView)
