import { createPattern } from './patterns/Pattern'
import { RatingBreakdownView } from './patterns/views/RatingBreakdown'

export type { RatingBreakdownProps } from './patterns/views/RatingBreakdown'

/** Ratings and reviews. */
export const RatingBreakdown = createPattern(RatingBreakdownView)
