import { createPattern } from './patterns/Pattern'
import { MegaNavigationView } from './patterns/views/MegaNavigation'

export type { MegaNavigationProps } from './patterns/views/MegaNavigation'

/** Big menu. */
export const MegaNavigation = createPattern(MegaNavigationView)
