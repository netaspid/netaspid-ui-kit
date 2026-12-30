import { createPattern } from './patterns/Pattern'
import { SupportOwnerView } from './patterns/views/SupportOwner'

export type { SupportOwnerProps } from './patterns/views/SupportOwner'

/** Assignee selection / Support. */
export const SupportOwner = createPattern(SupportOwnerView)
