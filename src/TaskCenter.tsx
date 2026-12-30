import { createPattern } from './patterns/Pattern'
import { TaskCenterView } from './patterns/views/TaskCenter'

export type { TaskCenterProps } from './patterns/views/TaskCenter'

/** Centre for background tasks. */
export const TaskCenter = createPattern(TaskCenterView)
