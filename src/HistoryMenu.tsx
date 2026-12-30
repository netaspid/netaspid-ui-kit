import { createPattern } from './patterns/Pattern'
import { HistoryMenuView } from './patterns/views/HistoryMenu'

export type { HistoryMenuProps } from './patterns/views/HistoryMenu'

/** History of transitions. */
export const HistoryMenu = createPattern(HistoryMenuView)
