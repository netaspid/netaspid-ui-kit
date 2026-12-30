import { createPattern } from './patterns/Pattern'
import { TaskDependencyView } from './patterns/views/TaskDependency'

export type { TaskDependencyProps } from './patterns/views/TaskDependency'

/** Dependence of tasks. */
export const TaskDependency = createPattern(TaskDependencyView)
