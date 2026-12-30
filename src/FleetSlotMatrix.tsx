import { createPattern } from './patterns/Pattern'
import { FleetSlotMatrixView } from './patterns/views/FleetSlotMatrix'

export type { FleetSlotMatrixProps } from './patterns/views/FleetSlotMatrix'

/** Placement / Fleet management. */
export const FleetSlotMatrix = createPattern(FleetSlotMatrixView)
