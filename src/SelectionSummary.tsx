import { createPattern } from './patterns/Pattern'
import { SelectionSummaryView } from './patterns/views/SelectionSummary'

export type { SelectionSummaryProps } from './patterns/views/SelectionSummary'

/** Outcome of allocation. */
export const SelectionSummary = createPattern(SelectionSummaryView)
