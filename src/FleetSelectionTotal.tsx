import { createPattern } from './patterns/Pattern'
import { FleetSelectionTotalView } from './patterns/views/FleetSelectionTotal'

export type { FleetSelectionTotalProps } from './patterns/views/FleetSelectionTotal'

/** Selection total / Fleet management. */
export const FleetSelectionTotal = createPattern(FleetSelectionTotalView)
