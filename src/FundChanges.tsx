import { createPattern } from './patterns/Pattern'
import { FundChangesView } from './patterns/views/FundChanges'

export type { FundChangesProps } from './patterns/views/FundChanges'

/** Change preview / Charity. */
export const FundChanges = createPattern(FundChangesView)
