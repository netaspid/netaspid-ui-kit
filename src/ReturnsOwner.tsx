import { createPattern } from './patterns/Pattern'
import { ReturnsOwnerView } from './patterns/views/ReturnsOwner'

export type { ReturnsOwnerProps } from './patterns/views/ReturnsOwner'

/** Assignee selection / Reverse logistics. */
export const ReturnsOwner = createPattern(ReturnsOwnerView)
