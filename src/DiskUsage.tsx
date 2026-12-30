import { createPattern } from './patterns/Pattern'
import { DiskUsageView } from './patterns/views/DiskUsage'

export type { DiskUsageProps } from './patterns/views/DiskUsage'

/** Filling the disk. */
export const DiskUsage = createPattern(DiskUsageView)
