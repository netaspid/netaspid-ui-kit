import { createPattern } from './patterns/Pattern'
import { OnboardAvatarGroupView } from './patterns/views/OnboardAvatarGroup'

export type { OnboardAvatarGroupProps } from './patterns/views/OnboardAvatarGroup'

/** Team / Staff adaptation. */
export const OnboardAvatarGroup = createPattern(OnboardAvatarGroupView)
