import { createPattern } from './patterns/Pattern'
import { RailOwnerView } from './patterns/views/RailOwner'

export type { RailOwnerProps } from './patterns/views/RailOwner'

/** Assignee selection / The railway. */
export const RailOwner = createPattern(RailOwnerView)
