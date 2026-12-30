import { createPattern } from './patterns/Pattern'
import { SupplyOwnerView } from './patterns/views/SupplyOwner'

export type { SupplyOwnerProps } from './patterns/views/SupplyOwner'

/** Assignee selection / Procurement. */
export const SupplyOwner = createPattern(SupplyOwnerView)
