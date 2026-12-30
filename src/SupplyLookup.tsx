import { createPattern } from './patterns/Pattern'
import { SupplyLookupView } from './patterns/views/SupplyLookup'

export type { SupplyLookupProps } from './patterns/views/SupplyLookup'

/** Item lookup / Procurement. */
export const SupplyLookup = createPattern(SupplyLookupView)
