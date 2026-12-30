import { createPattern } from './patterns/Pattern'
import { TabOverflowView } from './patterns/views/TabOverflow'

export type { TabOverflowProps } from './patterns/views/TabOverflow'

/** Hidden tabs. */
export const TabOverflow = createPattern(TabOverflowView)
