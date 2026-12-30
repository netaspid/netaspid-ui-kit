import { createPattern } from './patterns/Pattern'
import { EstateStageRailView } from './patterns/views/EstateStageRail'

export type { EstateStageRailProps } from './patterns/views/EstateStageRail'

/** Transition / Real estate. */
export const EstateStageRail = createPattern(EstateStageRailView)
