import { createPattern } from './patterns/Pattern'
import { ApprovalCardView } from './patterns/views/ApprovalCard'

export type { ApprovalCardProps } from './patterns/views/ApprovalCard'

/** Harmonization. */
export const ApprovalCard = createPattern(ApprovalCardView)
