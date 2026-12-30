import { createPattern } from './patterns/Pattern'
import { PortOwnerView } from './patterns/views/PortOwner'

export type { PortOwnerProps } from './patterns/views/PortOwner'

/** Assignee selection / Maritime logistics. */
export const PortOwner = createPattern(PortOwnerView)
