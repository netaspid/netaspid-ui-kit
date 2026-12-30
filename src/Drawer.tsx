import { createPattern } from './patterns/Pattern'
import { DrawerView } from './patterns/views/Drawer'

export type { DrawerProps } from './patterns/views/Drawer'

/** Sidebar. */
export const Drawer = createPattern(DrawerView)
