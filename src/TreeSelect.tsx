import { createPattern } from './patterns/Pattern'
import { TreeSelectView } from './patterns/views/TreeSelect'

export type { TreeSelectProps } from './patterns/views/TreeSelect'

/** Enclosed list. */
export const TreeSelect = createPattern(TreeSelectView)
