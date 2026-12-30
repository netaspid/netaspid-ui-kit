import { createPattern } from './patterns/Pattern'
import { AuthorRichTextToolbarView } from './patterns/views/AuthorRichTextToolbar'

export type { AuthorRichTextToolbarProps } from './patterns/views/AuthorRichTextToolbar'

/** Note / Publisher. */
export const AuthorRichTextToolbar = createPattern(AuthorRichTextToolbarView)
