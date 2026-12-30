import { createPattern } from './patterns/Pattern'
import { HeroSplitView } from './patterns/views/HeroSplit'

export type { HeroSplitProps } from './patterns/views/HeroSplit'

/** First screen with illustration. */
export const HeroSplit = createPattern(HeroSplitView)
