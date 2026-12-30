import { createPattern } from './patterns/Pattern'
import { LeadSourceView } from './patterns/views/LeadSource'

export type { LeadSourceProps } from './patterns/views/LeadSource'

/** Lead sources. */
export const LeadSource = createPattern(LeadSourceView)
