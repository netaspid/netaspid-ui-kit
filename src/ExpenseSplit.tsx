import { createPattern } from './patterns/Pattern'
import { ExpenseSplitView } from './patterns/views/ExpenseSplit'

export type { ExpenseSplitProps } from './patterns/views/ExpenseSplit'

/** Breakdown of expenditures. */
export const ExpenseSplit = createPattern(ExpenseSplitView)
