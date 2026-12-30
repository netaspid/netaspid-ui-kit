import { createPattern } from './patterns/Pattern'
import { TreeNavigationView } from './patterns/views/TreeNavigation'

export type { TreeNavigationProps } from './patterns/views/TreeNavigation'

/** Section tree. */
export const TreeNavigation = createPattern(TreeNavigationView)
