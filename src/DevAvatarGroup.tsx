import { createPattern } from './patterns/Pattern'
import { DevAvatarGroupView } from './patterns/views/DevAvatarGroup'

export type { DevAvatarGroupProps } from './patterns/views/DevAvatarGroup'

/** Team / Development of software. */
export const DevAvatarGroup = createPattern(DevAvatarGroupView)
