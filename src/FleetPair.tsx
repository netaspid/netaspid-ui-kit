import { createPattern } from './patterns/Pattern'
import { FleetPairView } from './patterns/views/FleetPair'

export type { FleetPairProps } from './patterns/views/FleetPair'

/** Record comparison / Fleet management. */
export const FleetPair = createPattern(FleetPairView)
