import { createPattern } from './patterns/Pattern'
import { DocumentReviewView } from './patterns/views/DocumentReview'

export type { DocumentReviewProps } from './patterns/views/DocumentReview'

/** Editing and harmonization. */
export const DocumentReview = createPattern(DocumentReviewView)
