import { createPattern } from './patterns/Pattern'
import { FulfillIdentityView } from './patterns/views/FulfillIdentity'

export type { FulfillIdentityProps } from './patterns/views/FulfillIdentity'

/** Item details / Warehouse and equipment. */
export const FulfillIdentity = createPattern(FulfillIdentityView)
