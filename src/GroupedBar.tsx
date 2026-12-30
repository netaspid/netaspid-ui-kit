import { createPattern } from './patterns/Pattern'
import { GroupedBarView } from './patterns/views/GroupedBar'

export type { GroupedBarProps } from './patterns/views/GroupedBar'

/** Column groups. */
export const GroupedBar = createPattern(GroupedBarView)
