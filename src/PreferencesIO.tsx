import { createPattern } from './patterns/Pattern'
import { PreferencesIOView } from './patterns/views/PreferencesIO'

export type { PreferencesIOProps } from './patterns/views/PreferencesIO'

/** Profile settings. */
export const PreferencesIO = createPattern(PreferencesIOView)
