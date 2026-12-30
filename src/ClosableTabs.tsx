import { createPattern } from './patterns/Pattern'
import { ClosableTabsView } from './patterns/views/ClosableTabs'

export type { ClosableTabsProps } from './patterns/views/ClosableTabs'

/** Closed tabs. */
export const ClosableTabs = createPattern(ClosableTabsView)
