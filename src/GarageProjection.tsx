import { createPattern } from './patterns/Pattern'
import { GarageProjectionView } from './patterns/views/GarageProjection'

export type { GarageProjectionProps } from './patterns/views/GarageProjection'

/** Period forecast / Autoservice. */
export const GarageProjection = createPattern(GarageProjectionView)
