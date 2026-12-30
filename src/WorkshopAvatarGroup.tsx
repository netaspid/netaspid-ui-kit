import { createPattern } from './patterns/Pattern'
import { WorkshopAvatarGroupView } from './patterns/views/WorkshopAvatarGroup'

export type { WorkshopAvatarGroupProps } from './patterns/views/WorkshopAvatarGroup'

/** Team / Production. */
export const WorkshopAvatarGroup = createPattern(WorkshopAvatarGroupView)
