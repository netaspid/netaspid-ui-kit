import { createPattern } from './patterns/Pattern'
import { FootnoteView } from './patterns/views/Footnote'

export type { FootnoteProps } from './patterns/views/Footnote'

/** Footnote. */
export const Footnote = createPattern(FootnoteView)
