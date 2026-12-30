import { createPattern } from './patterns/Pattern'
import { OrderTrackerView } from './patterns/views/OrderTracker'

export type { OrderTrackerProps } from './patterns/views/OrderTracker'

/** Order path. */
export const OrderTracker = createPattern(OrderTrackerView)
