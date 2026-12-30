import { createPattern } from './patterns/Pattern'
import { TaskTileView } from './patterns/views/TaskTile'

export type { TaskTileProps } from './patterns/views/TaskTile'

/** Task tiles. */
export const TaskTile = createPattern(TaskTileView)
