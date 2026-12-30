import { createPattern } from './patterns/Pattern'
import { RichTextToolbarView } from './patterns/views/RichTextToolbar'

export type { RichTextToolbarProps } from './patterns/views/RichTextToolbar'

/** Formatting text. */
export const RichTextToolbar = createPattern(RichTextToolbarView)
