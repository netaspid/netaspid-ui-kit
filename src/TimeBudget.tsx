import { createPattern } from './patterns/Pattern'
import { TimeBudgetView } from './patterns/views/TimeBudget'

export type { TimeBudgetProps } from './patterns/views/TimeBudget'

/** Budget time. */
export const TimeBudget = createPattern(TimeBudgetView)
