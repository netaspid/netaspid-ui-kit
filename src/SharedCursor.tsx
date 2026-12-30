import { createPattern } from './patterns/Pattern'
import { SharedCursorView } from './patterns/views/SharedCursor'

export type { SharedCursorProps } from './patterns/views/SharedCursor'

/** Common cursor. */
export const SharedCursor = createPattern(SharedCursorView)
