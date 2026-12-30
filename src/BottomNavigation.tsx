import { createPattern } from './patterns/Pattern'
import { BottomNavigationView } from './patterns/views/BottomNavigation'

export type { BottomNavigationProps } from './patterns/views/BottomNavigation'

/** Lower navigation. */
export const BottomNavigation = createPattern(BottomNavigationView)
