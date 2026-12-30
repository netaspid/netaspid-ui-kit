import { createPattern } from './patterns/Pattern'
import { FulfillProjectionView } from './patterns/views/FulfillProjection'

export type { FulfillProjectionProps } from './patterns/views/FulfillProjection'

/** Period forecast / Warehouse and equipment. */
export const FulfillProjection = createPattern(FulfillProjectionView)
