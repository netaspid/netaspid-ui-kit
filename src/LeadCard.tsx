import { createPattern } from './patterns/Pattern'
import { LeadCardView } from './patterns/views/LeadCard'

export type { LeadCardProps } from './patterns/views/LeadCard'

/** Lida card. */
export const LeadCard = createPattern(LeadCardView)
