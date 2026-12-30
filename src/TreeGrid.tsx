import { createPattern } from './patterns/Pattern'
import { TreeGridView } from './patterns/views/TreeGrid'

export type { TreeGridProps } from './patterns/views/TreeGrid'

/** Hierarchy and outcome. */
export const TreeGrid = createPattern(TreeGridView)
