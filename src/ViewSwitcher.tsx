import { createPattern } from './patterns/Pattern'
import { ViewSwitcherView } from './patterns/views/ViewSwitcher'

export type { ViewSwitcherProps } from './patterns/views/ViewSwitcher'

/** View switcher. */
export const ViewSwitcher = createPattern(ViewSwitcherView)
