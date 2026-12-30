import { createPattern } from './patterns/Pattern'
import { RAIDView } from './patterns/views/RAID'

export type { RAIDProps } from './patterns/views/RAID'

/** RAID group. */
export const RAID = createPattern(RAIDView)
