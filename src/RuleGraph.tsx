import { createPattern } from './patterns/Pattern'
import { RuleGraphView } from './patterns/views/RuleGraph'

export type { RuleGraphProps } from './patterns/views/RuleGraph'

/** Visual graph of rules. */
export const RuleGraph = createPattern(RuleGraphView)
