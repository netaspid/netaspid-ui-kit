import { createPattern } from './patterns/Pattern'
import { TaskbarView } from './patterns/views/Taskbar'

export type { TaskbarProps } from './patterns/views/Taskbar'

/** Taskbar. */
export const Taskbar = createPattern(TaskbarView)
