import { createPattern } from './patterns/Pattern'
import { HeroSectionView } from './patterns/views/HeroSection'

export type { HeroSectionProps } from './patterns/views/HeroSection'

/** First screen. */
export const HeroSection = createPattern(HeroSectionView)
