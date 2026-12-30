import { createPattern } from './patterns/Pattern'
import { RackElevationView } from './patterns/views/RackElevation'

export type { RackElevationProps } from './patterns/views/RackElevation'

/** Stack pattern. */
export const RackElevation = createPattern(RackElevationView)
