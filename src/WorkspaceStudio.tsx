import { createPattern } from './patterns/Pattern'
import { WorkspaceStudioView } from './patterns/views/WorkspaceStudio'

export type { WorkspaceStudioProps } from './patterns/views/WorkspaceStudio'

/** Interface profiles. */
export const WorkspaceStudio = createPattern(WorkspaceStudioView)
