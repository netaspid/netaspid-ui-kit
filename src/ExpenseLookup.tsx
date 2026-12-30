import { createPattern } from './patterns/Pattern'
import { ExpenseLookupView } from './patterns/views/ExpenseLookup'

export type { ExpenseLookupProps } from './patterns/views/ExpenseLookup'

/** Item lookup / Advance reports. */
export const ExpenseLookup = createPattern(ExpenseLookupView)
