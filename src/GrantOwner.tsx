import { createPattern } from './patterns/Pattern'
import { GrantOwnerView } from './patterns/views/GrantOwner'

export type { GrantOwnerProps } from './patterns/views/GrantOwner'

/** Assignee selection / Grants. */
export const GrantOwner = createPattern(GrantOwnerView)
