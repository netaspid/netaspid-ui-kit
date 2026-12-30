import { createPattern } from './patterns/Pattern'
import { AirOwnerView } from './patterns/views/AirOwner'

export type { AirOwnerProps } from './patterns/views/AirOwner'

/** Assignee selection / Air quality. */
export const AirOwner = createPattern(AirOwnerView)
