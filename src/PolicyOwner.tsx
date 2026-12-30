import { createPattern } from './patterns/Pattern'
import { PolicyOwnerView } from './patterns/views/PolicyOwner'

export type { PolicyOwnerProps } from './patterns/views/PolicyOwner'

/** Assignee selection / Insurance. */
export const PolicyOwner = createPattern(PolicyOwnerView)
