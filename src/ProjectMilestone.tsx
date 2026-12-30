import { createPattern } from './patterns/Pattern'
import { ProjectMilestoneView } from './patterns/views/ProjectMilestone'

export type { ProjectMilestoneProps } from './patterns/views/ProjectMilestone'

/** Project milestones. */
export const ProjectMilestone = createPattern(ProjectMilestoneView)
