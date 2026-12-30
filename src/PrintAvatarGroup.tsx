import { createPattern } from './patterns/Pattern'
import { PrintAvatarGroupView } from './patterns/views/PrintAvatarGroup'

export type { PrintAvatarGroupProps } from './patterns/views/PrintAvatarGroup'

/** Team / Printing. */
export const PrintAvatarGroup = createPattern(PrintAvatarGroupView)
