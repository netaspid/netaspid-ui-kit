import { createPattern } from './patterns/Pattern'
import { LocaleRichTextToolbarView } from './patterns/views/LocaleRichTextToolbar'

export type { LocaleRichTextToolbarProps } from './patterns/views/LocaleRichTextToolbar'

/** Note / Translations. */
export const LocaleRichTextToolbar = createPattern(LocaleRichTextToolbarView)
