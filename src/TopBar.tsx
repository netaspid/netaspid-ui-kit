import { createPattern } from './patterns/Pattern'
import { TopBarView } from './patterns/views/TopBar'

export type { TopBarProps } from './patterns/views/TopBar'

/** Top panel. */
export const TopBar = createPattern(TopBarView)
