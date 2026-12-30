import { createPattern } from './patterns/Pattern'
import { LanguageMenuView } from './patterns/views/LanguageMenu'

export type { LanguageMenuProps } from './patterns/views/LanguageMenu'

/** Choosing language. */
export const LanguageMenu = createPattern(LanguageMenuView)
