import { createPattern } from './patterns/Pattern'
import { RepairAvatarGroupView } from './patterns/views/RepairAvatarGroup'

export type { RepairAvatarGroupProps } from './patterns/views/RepairAvatarGroup'

/** Team / Repair of machinery. */
export const RepairAvatarGroup = createPattern(RepairAvatarGroupView)
