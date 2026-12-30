import { createPattern } from './patterns/Pattern'
import { BannerView } from './patterns/views/Banner'

export type { BannerProps } from './patterns/views/Banner'

/** Banner. */
export const Banner = createPattern(BannerView)
