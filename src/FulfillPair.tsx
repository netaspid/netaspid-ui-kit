import { createPattern } from './patterns/Pattern'
import { FulfillPairView } from './patterns/views/FulfillPair'

export type { FulfillPairProps } from './patterns/views/FulfillPair'

/** Record comparison / Warehouse and equipment. */
export const FulfillPair = createPattern(FulfillPairView)
