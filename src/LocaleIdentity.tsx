import { createPattern } from './patterns/Pattern'
import { LocaleIdentityView } from './patterns/views/LocaleIdentity'

export type { LocaleIdentityProps } from './patterns/views/LocaleIdentity'

/** Item details / Translations. */
export const LocaleIdentity = createPattern(LocaleIdentityView)
