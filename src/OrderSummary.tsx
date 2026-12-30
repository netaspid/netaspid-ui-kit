import { createPattern } from './patterns/Pattern'
import { OrderSummaryView } from './patterns/views/OrderSummary'

export type { OrderSummaryProps } from './patterns/views/OrderSummary'

/** Outcome of order. */
export const OrderSummary = createPattern(OrderSummaryView)
