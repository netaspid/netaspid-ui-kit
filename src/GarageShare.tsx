import { createPattern } from './patterns/Pattern'
import { GarageShareView } from './patterns/views/GarageShare'

export type { GarageShareProps } from './patterns/views/GarageShare'

/** Metric breakdown / Autoservice. */
export const GarageShare = createPattern(GarageShareView)
