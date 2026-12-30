import { createPattern } from './patterns/Pattern'
import { SkeletonTableView } from './patterns/views/SkeletonTable'

export type { SkeletonTableProps } from './patterns/views/SkeletonTable'

/** Skeleton table. */
export const SkeletonTable = createPattern(SkeletonTableView)
