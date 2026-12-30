import { createPattern } from './patterns/Pattern'
import { AvatarGroupView } from './patterns/views/AvatarGroup'

export type { AvatarGroupProps } from './patterns/views/AvatarGroup'

/** A stack of avatars. */
export const AvatarGroup = createPattern(AvatarGroupView)
