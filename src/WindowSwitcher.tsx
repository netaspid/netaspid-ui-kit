import { createPattern } from './patterns/Pattern'
import { WindowSwitcherView } from './patterns/views/WindowSwitcher'

export type { WindowSwitcherProps } from './patterns/views/WindowSwitcher'

/** Choice of window. */
export const WindowSwitcher = createPattern(WindowSwitcherView)
