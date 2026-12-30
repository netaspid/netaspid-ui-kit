import { createPattern } from './patterns/Pattern'
import { ProjectHomeView } from './patterns/views/ProjectHome'

export type { ProjectHomeProps } from './patterns/views/ProjectHome'

/** Project space. */
export const ProjectHome = createPattern(ProjectHomeView)
