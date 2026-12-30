import { createPattern } from './patterns/Pattern'
import { CommentPinView } from './patterns/views/CommentPin'

export type { CommentPinProps } from './patterns/views/CommentPin'

/** A note on canvas. */
export const CommentPin = createPattern(CommentPinView)
