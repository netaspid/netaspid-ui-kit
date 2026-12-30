import { createPattern } from './patterns/Pattern'
import { ExpensePairView } from './patterns/views/ExpensePair'

export type { ExpensePairProps } from './patterns/views/ExpensePair'

/** Record comparison / Advance reports. */
export const ExpensePair = createPattern(ExpensePairView)
