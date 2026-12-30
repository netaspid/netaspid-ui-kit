import { createPattern } from './patterns/Pattern'
import { LocaleOwnerView } from './patterns/views/LocaleOwner'

export type { LocaleOwnerProps } from './patterns/views/LocaleOwner'

/** Assignee selection / Translations. */
export const LocaleOwner = createPattern(LocaleOwnerView)
