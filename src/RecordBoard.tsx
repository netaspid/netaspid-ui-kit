import { createPattern } from './patterns/Pattern'
import { RecordBoardView } from './patterns/views/RecordBoard'

export type { RecordBoardProps } from './patterns/views/RecordBoard'

/** Stage board. */
export const RecordBoard = createPattern(RecordBoardView)
