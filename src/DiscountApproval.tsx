import { createPattern } from './patterns/Pattern'
import { DiscountApprovalView } from './patterns/views/DiscountApproval'

export type { DiscountApprovalProps } from './patterns/views/DiscountApproval'

/** Harmonization of the discount. */
export const DiscountApproval = createPattern(DiscountApprovalView)
