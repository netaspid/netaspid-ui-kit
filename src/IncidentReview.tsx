import { createPattern } from './patterns/Pattern'
import { IncidentReviewView } from './patterns/views/IncidentReview'

export type { IncidentReviewProps } from './patterns/views/IncidentReview'

/** Discussion of the incident. */
export const IncidentReview = createPattern(IncidentReviewView)
