import { createPattern } from './patterns/Pattern'
import { MediaCarouselView } from './patterns/views/MediaCarousel'

export type { MediaCarouselProps } from './patterns/views/MediaCarousel'

/** Materials gallery. */
export const MediaCarousel = createPattern(MediaCarouselView)
