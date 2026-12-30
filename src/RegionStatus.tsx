import { createPattern } from './patterns/Pattern'
import { RegionStatusView } from './patterns/views/RegionStatus'

export type { RegionStatusProps } from './patterns/views/RegionStatus'

/** Status of regions. */
export const RegionStatus = createPattern(RegionStatusView)
