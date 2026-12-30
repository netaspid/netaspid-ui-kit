import { createPattern } from './patterns/Pattern'
import { MoveOwnerView } from './patterns/views/MoveOwner'

export type { MoveOwnerProps } from './patterns/views/MoveOwner'

/** Assignee selection / Relocations. */
export const MoveOwner = createPattern(MoveOwnerView)
