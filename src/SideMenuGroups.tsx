import { createPattern } from './patterns/Pattern'
import { SideMenuGroupsView } from './patterns/views/SideMenuGroups'

export type { SideMenuGroupsProps } from './patterns/views/SideMenuGroups'

/** Enclosed menu. */
export const SideMenuGroups = createPattern(SideMenuGroupsView)
