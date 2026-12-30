import { createPattern } from './patterns/Pattern'
import { FulfillStatusActionView } from './patterns/views/FulfillStatusAction'

export type { FulfillStatusActionProps } from './patterns/views/FulfillStatusAction'

/** Status action / Warehouse and equipment. */
export const FulfillStatusAction = createPattern(FulfillStatusActionView)
