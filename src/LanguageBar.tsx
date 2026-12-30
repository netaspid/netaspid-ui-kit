import { createPattern } from './patterns/Pattern'
import { LanguageBarView } from './patterns/views/LanguageBar'

export type { LanguageBarProps } from './patterns/views/LanguageBar'

/** Keyboard language. */
export const LanguageBar = createPattern(LanguageBarView)
