import { createPattern } from './patterns/Pattern'
import { FieldRuleView } from './patterns/views/FieldRule'

export type { FieldRuleProps } from './patterns/views/FieldRule'

/** Selection rule / On-site service. */
export const FieldRule = createPattern(FieldRuleView)
