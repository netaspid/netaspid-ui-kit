import { createPattern } from './patterns/Pattern'
import { EstateAvatarGroupView } from './patterns/views/EstateAvatarGroup'

export type { EstateAvatarGroupProps } from './patterns/views/EstateAvatarGroup'

/** Team / Real estate. */
export const EstateAvatarGroup = createPattern(EstateAvatarGroupView)
