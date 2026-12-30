import { createPattern } from './patterns/Pattern'
import { SplitNavigationView } from './patterns/views/SplitNavigation'

export type { SplitNavigationProps } from './patterns/views/SplitNavigation'

/** Two-level navigation. */
export const SplitNavigation = createPattern(SplitNavigationView)
