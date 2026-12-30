import { createPattern } from './patterns/Pattern'
import { ActionRailView } from './patterns/views/ActionRail'

export type { ActionRailProps } from './patterns/views/ActionRail'

/** Vertical panel. */
export const ActionRail = createPattern(ActionRailView)
