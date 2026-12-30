import { createPattern } from './patterns/Pattern'
import { SupplyPairView } from './patterns/views/SupplyPair'

export type { SupplyPairProps } from './patterns/views/SupplyPair'

/** Record comparison / Procurement. */
export const SupplyPair = createPattern(SupplyPairView)
