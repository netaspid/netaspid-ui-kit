import { createPattern } from './patterns/Pattern'
import { SkeletonCardView } from './patterns/views/SkeletonCard'

export type { SkeletonCardProps } from './patterns/views/SkeletonCard'

/** Skeleton cards. */
export const SkeletonCard = createPattern(SkeletonCardView)
