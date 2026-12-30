import { createPattern } from './patterns/Pattern'
import { JumpListView } from './patterns/views/JumpList'

export type { JumpListProps } from './patterns/views/JumpList'

/** Quick transition. */
export const JumpList = createPattern(JumpListView)
