import { createPattern } from './patterns/Pattern'
import { FieldOwnerView } from './patterns/views/FieldOwner'

export type { FieldOwnerProps } from './patterns/views/FieldOwner'

/** Assignee selection / On-site service. */
export const FieldOwner = createPattern(FieldOwnerView)
