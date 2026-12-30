import { createPattern } from './patterns/Pattern'
import { RepairStageRailView } from './patterns/views/RepairStageRail'

export type { RepairStageRailProps } from './patterns/views/RepairStageRail'

/** Transition / Repair of machinery. */
export const RepairStageRail = createPattern(RepairStageRailView)
