import { createPattern } from './patterns/Pattern'
import { PrintRuleView } from './patterns/views/PrintRule'

export type { PrintRuleProps } from './patterns/views/PrintRule'

/** Selection rule / Printing. */
export const PrintRule = createPattern(PrintRuleView)
