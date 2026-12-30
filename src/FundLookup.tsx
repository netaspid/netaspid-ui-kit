import { createPattern } from './patterns/Pattern'
import { FundLookupView } from './patterns/views/FundLookup'

export type { FundLookupProps } from './patterns/views/FundLookup'

/** Item lookup / Charity. */
export const FundLookup = createPattern(FundLookupView)
