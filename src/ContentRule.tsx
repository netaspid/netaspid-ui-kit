import { createPattern } from './patterns/Pattern'
import { ContentRuleView } from './patterns/views/ContentRule'

export type { ContentRuleProps } from './patterns/views/ContentRule'

/** Selection rule / Editorial. */
export const ContentRule = createPattern(ContentRuleView)
