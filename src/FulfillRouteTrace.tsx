import { createPattern } from './patterns/Pattern'
import { FulfillRouteTraceView } from './patterns/views/FulfillRouteTrace'

export type { FulfillRouteTraceProps } from './patterns/views/FulfillRouteTrace'

/** Map / Warehouse and equipment. */
export const FulfillRouteTrace = createPattern(FulfillRouteTraceView)
