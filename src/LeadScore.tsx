import { createPattern } from './patterns/Pattern'
import { LeadScoreView } from './patterns/views/LeadScore'

export type { LeadScoreProps } from './patterns/views/LeadScore'

/** Evaluation of interest. */
export const LeadScore = createPattern(LeadScoreView)
