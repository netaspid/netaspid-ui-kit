import { createPattern } from './patterns/Pattern'
import { FundChecklistView } from './patterns/views/FundChecklist'

export type { FundChecklistProps } from './patterns/views/FundChecklist'

/** Completeness check / Charity. */
export const FundChecklist = createPattern(FundChecklistView)
