import { createPattern } from './patterns/Pattern'
import { SupplyIdentityView } from './patterns/views/SupplyIdentity'

export type { SupplyIdentityProps } from './patterns/views/SupplyIdentity'

/** Item details / Procurement. */
export const SupplyIdentity = createPattern(SupplyIdentityView)
