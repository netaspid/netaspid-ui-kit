import { createPattern } from './patterns/Pattern'
import { SectionMenuView } from './patterns/views/SectionMenu'

export type { SectionMenuProps } from './patterns/views/SectionMenu'

/** Section menu. */
export const SectionMenu = createPattern(SectionMenuView)
