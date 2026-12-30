import { createPattern } from './patterns/Pattern'
import { MuseumRichTextToolbarView } from './patterns/views/MuseumRichTextToolbar'

export type { MuseumRichTextToolbarProps } from './patterns/views/MuseumRichTextToolbar'

/** Note / Museum funds. */
export const MuseumRichTextToolbar = createPattern(MuseumRichTextToolbarView)
