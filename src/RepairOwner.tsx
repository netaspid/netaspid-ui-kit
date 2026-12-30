import { createPattern } from './patterns/Pattern'
import { RepairOwnerView } from './patterns/views/RepairOwner'

export type { RepairOwnerProps } from './patterns/views/RepairOwner'

/** Assignee selection / Repair of machinery. */
export const RepairOwner = createPattern(RepairOwnerView)
