import { createPattern } from './patterns/Pattern'
import { SidebarView } from './patterns/views/Sidebar'

export type { SidebarProps } from './patterns/views/Sidebar'

/** Side menu. */
export const Sidebar = createPattern(SidebarView)
