import { createPattern } from './patterns/Pattern'
import { MuseumRuleView } from './patterns/views/MuseumRule'

export type { MuseumRuleProps } from './patterns/views/MuseumRule'

/** Selection rule / Museum funds. */
export const MuseumRule = createPattern(MuseumRuleView)
