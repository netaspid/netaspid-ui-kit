import { createPattern } from './patterns/Pattern'
import { ToolbarView } from './patterns/views/Toolbar'

export type { ToolbarProps } from './patterns/views/Toolbar'

/** Toolbar. */
export const Toolbar = createPattern(ToolbarView)
