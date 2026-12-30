import { createPattern } from './patterns/Pattern'
import { VerticalTabsView } from './patterns/views/VerticalTabs'

export type { VerticalTabsProps } from './patterns/views/VerticalTabs'

/** Vertical tabs. */
export const VerticalTabs = createPattern(VerticalTabsView)
