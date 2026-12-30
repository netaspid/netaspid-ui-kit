import { createPattern } from './patterns/Pattern'
import { SupplyFanSpeedView } from './patterns/views/SupplyFanSpeed'

export type { SupplyFanSpeedProps } from './patterns/views/SupplyFanSpeed'

/** Regulator / Procurement. */
export const SupplyFanSpeed = createPattern(SupplyFanSpeedView)
