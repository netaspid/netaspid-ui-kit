import { createPattern } from './patterns/Pattern'
import { SupplyProjectionView } from './patterns/views/SupplyProjection'

export type { SupplyProjectionProps } from './patterns/views/SupplyProjection'

/** Period forecast / Procurement. */
export const SupplyProjection = createPattern(SupplyProjectionView)
