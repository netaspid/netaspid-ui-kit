import { createPattern } from './patterns/Pattern'
import { MultiCursorView } from './patterns/views/MultiCursor'

export type { MultiCursorProps } from './patterns/views/MultiCursor'

/** Participants in the session. */
export const MultiCursor = createPattern(MultiCursorView)
