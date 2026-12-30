import { createPattern } from './patterns/Pattern'
import { AgroOwnerView } from './patterns/views/AgroOwner'

export type { AgroOwnerProps } from './patterns/views/AgroOwner'

/** Assignee selection / Greenhouses. */
export const AgroOwner = createPattern(AgroOwnerView)
