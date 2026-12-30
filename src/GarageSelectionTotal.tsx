import { createPattern } from './patterns/Pattern'
import { GarageSelectionTotalView } from './patterns/views/GarageSelectionTotal'

export type { GarageSelectionTotalProps } from './patterns/views/GarageSelectionTotal'

/** Selection total / Autoservice. */
export const GarageSelectionTotal = createPattern(GarageSelectionTotalView)
