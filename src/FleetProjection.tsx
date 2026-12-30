import { createPattern } from './patterns/Pattern'
import { FleetProjectionView } from './patterns/views/FleetProjection'

export type { FleetProjectionProps } from './patterns/views/FleetProjection'

/** Period forecast / Fleet management. */
export const FleetProjection = createPattern(FleetProjectionView)
