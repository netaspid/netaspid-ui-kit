import { createPattern } from './patterns/Pattern'
import { ReviewThreadView } from './patterns/views/ReviewThread'

export type { ReviewThreadProps } from './patterns/views/ReviewThread'

/** Discussion of the block. */
export const ReviewThread = createPattern(ReviewThreadView)
