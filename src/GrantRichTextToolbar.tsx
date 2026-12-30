import { createPattern } from './patterns/Pattern'
import { GrantRichTextToolbarView } from './patterns/views/GrantRichTextToolbar'

export type { GrantRichTextToolbarProps } from './patterns/views/GrantRichTextToolbar'

/** Note / Grants. */
export const GrantRichTextToolbar = createPattern(GrantRichTextToolbarView)
