import { createPattern } from './patterns/Pattern'
import { PolicyRichTextToolbarView } from './patterns/views/PolicyRichTextToolbar'

export type { PolicyRichTextToolbarProps } from './patterns/views/PolicyRichTextToolbar'

/** Note / Insurance. */
export const PolicyRichTextToolbar = createPattern(PolicyRichTextToolbarView)
