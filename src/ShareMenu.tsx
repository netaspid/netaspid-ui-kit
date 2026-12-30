import { createPattern } from './patterns/Pattern'
import { ShareMenuView } from './patterns/views/ShareMenu'

export type { ShareMenuProps } from './patterns/views/ShareMenu'

/** Share the material. */
export const ShareMenu = createPattern(ShareMenuView)
