import { createPattern } from './patterns/Pattern'
import { FleetStatusActionView } from './patterns/views/FleetStatusAction'

export type { FleetStatusActionProps } from './patterns/views/FleetStatusAction'

/** Status action / Fleet management. */
export const FleetStatusAction = createPattern(FleetStatusActionView)
