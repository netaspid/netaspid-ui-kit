import { createPattern } from './patterns/Pattern'
import { FulfillLookupView } from './patterns/views/FulfillLookup'

export type { FulfillLookupProps } from './patterns/views/FulfillLookup'

/** Item lookup / Warehouse and equipment. */
export const FulfillLookup = createPattern(FulfillLookupView)
