import { createPattern } from './patterns/Pattern'
import { PathMatrixView } from './patterns/views/PathMatrix'

export type { PathMatrixProps } from './patterns/views/PathMatrix'

/** Availability map. */
export const PathMatrix = createPattern(PathMatrixView)
