import { createPattern } from './patterns/Pattern'
import { GarageStatusActionView } from './patterns/views/GarageStatusAction'

export type { GarageStatusActionProps } from './patterns/views/GarageStatusAction'

/** Status action / Autoservice. */
export const GarageStatusAction = createPattern(GarageStatusActionView)
