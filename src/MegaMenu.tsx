import { createPattern } from './patterns/Pattern'
import { MegaMenuView } from './patterns/views/MegaMenu'

export type { MegaMenuProps } from './patterns/views/MegaMenu'

/** Megamenu. */
export const MegaMenu = createPattern(MegaMenuView)
