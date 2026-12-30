import { createPattern } from './patterns/Pattern'
import { LocaleRuleView } from './patterns/views/LocaleRule'

export type { LocaleRuleProps } from './patterns/views/LocaleRule'

/** Selection rule / Translations. */
export const LocaleRule = createPattern(LocaleRuleView)
