import { createPattern } from './patterns/Pattern'
import { StageRailView } from './patterns/views/StageRail'

export type { StageRailProps } from './patterns/views/StageRail'

/** Stages of transaction. */
export const StageRail = createPattern(StageRailView)
