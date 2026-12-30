import { createPattern } from './patterns/Pattern'
import { FulfillShareView } from './patterns/views/FulfillShare'

export type { FulfillShareProps } from './patterns/views/FulfillShare'

/** Metric breakdown / Warehouse and equipment. */
export const FulfillShare = createPattern(FulfillShareView)
