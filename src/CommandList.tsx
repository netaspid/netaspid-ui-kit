import { createPattern } from './patterns/Pattern'
import { CommandListView } from './patterns/views/CommandList'

export type { CommandListProps } from './patterns/views/CommandList'

/** List of teams. */
export const CommandList = createPattern(CommandListView)
