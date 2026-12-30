import { createPattern } from './patterns/Pattern'
import { GarageOwnerView } from './patterns/views/GarageOwner'

export type { GarageOwnerProps } from './patterns/views/GarageOwner'

/** Assignee selection / Autoservice. */
export const GarageOwner = createPattern(GarageOwnerView)
