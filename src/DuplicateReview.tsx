import { createPattern } from './patterns/Pattern'
import { DuplicateReviewView } from './patterns/views/DuplicateReview'

export type { DuplicateReviewProps } from './patterns/views/DuplicateReview'

/** Reconciling takes. */
export const DuplicateReview = createPattern(DuplicateReviewView)
