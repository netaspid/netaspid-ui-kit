import { createPattern } from './patterns/Pattern'
import { RebuildView } from './patterns/views/Rebuild'

export type { RebuildProps } from './patterns/views/Rebuild'

/** RAID rebuild. */
export const Rebuild = createPattern(RebuildView)
