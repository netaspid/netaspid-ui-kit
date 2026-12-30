import { createPattern } from './patterns/Pattern'
import { NavigationRailView } from './patterns/views/NavigationRail'

export type { NavigationRailProps } from './patterns/views/NavigationRail'

/** Narrow menu. */
export const NavigationRail = createPattern(NavigationRailView)
