import { createPattern } from './patterns/Pattern'
import { DesktopSwitcherView } from './patterns/views/DesktopSwitcher'

export type { DesktopSwitcherProps } from './patterns/views/DesktopSwitcher'

/** Virtual tables. */
export const DesktopSwitcher = createPattern(DesktopSwitcherView)
