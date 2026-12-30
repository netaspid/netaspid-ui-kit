import { createPattern } from './patterns/Pattern'
import { ContextMenuView } from './patterns/views/ContextMenu'

export type { ContextMenuProps } from './patterns/views/ContextMenu'

/** Contextual menu. */
export const ContextMenu = createPattern(ContextMenuView)
