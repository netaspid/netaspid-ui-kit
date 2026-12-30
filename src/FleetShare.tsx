import { createPattern } from './patterns/Pattern'
import { FleetShareView } from './patterns/views/FleetShare'

export type { FleetShareProps } from './patterns/views/FleetShare'

/** Metric breakdown / Fleet management. */
export const FleetShare = createPattern(FleetShareView)
