import { createPattern } from './patterns/Pattern'
import { PathBarView } from './patterns/views/PathBar'

export type { PathBarProps } from './patterns/views/PathBar'

/** Line of path. */
export const PathBar = createPattern(PathBarView)
