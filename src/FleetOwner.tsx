import { createPattern } from './patterns/Pattern'
import { FleetOwnerView } from './patterns/views/FleetOwner'

export type { FleetOwnerProps } from './patterns/views/FleetOwner'

/** Assignee selection / Fleet management. */
export const FleetOwner = createPattern(FleetOwnerView)
