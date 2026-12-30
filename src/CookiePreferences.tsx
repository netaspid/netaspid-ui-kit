import { createPattern } from './patterns/Pattern'
import { CookiePreferencesView } from './patterns/views/CookiePreferences'

export type { CookiePreferencesProps } from './patterns/views/CookiePreferences'

/** File settings cookie. */
export const CookiePreferences = createPattern(CookiePreferencesView)
