import { createPattern } from './patterns/Pattern'
import { StudioOwnerView } from './patterns/views/StudioOwner'

export type { StudioOwnerProps } from './patterns/views/StudioOwner'

/** Assignee selection / Photo studios. */
export const StudioOwner = createPattern(StudioOwnerView)
