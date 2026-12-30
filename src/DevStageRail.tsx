import { createPattern } from './patterns/Pattern'
import { DevStageRailView } from './patterns/views/DevStageRail'

export type { DevStageRailProps } from './patterns/views/DevStageRail'

/** Transition / Development of software. */
export const DevStageRail = createPattern(DevStageRailView)
