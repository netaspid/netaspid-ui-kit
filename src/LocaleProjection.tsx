import { createPattern } from './patterns/Pattern'
import { LocaleProjectionView } from './patterns/views/LocaleProjection'

export type { LocaleProjectionProps } from './patterns/views/LocaleProjection'

/** Period forecast / Translations. */
export const LocaleProjection = createPattern(LocaleProjectionView)
