import { createPattern } from './patterns/Pattern'
import { FulfillOwnerView } from './patterns/views/FulfillOwner'

export type { FulfillOwnerProps } from './patterns/views/FulfillOwner'

/** Assignee selection / Warehouse and equipment. */
export const FulfillOwner = createPattern(FulfillOwnerView)
