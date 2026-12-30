import { createPattern } from './patterns/Pattern'
import { SloBudgetView } from './patterns/views/SloBudget'

export type { SloBudgetProps } from './patterns/views/SloBudget'

/** Error budget. */
export const SloBudget = createPattern(SloBudgetView)
