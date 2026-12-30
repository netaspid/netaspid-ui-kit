import { createPattern } from './patterns/Pattern'
import { PaymentRouteView } from './patterns/views/PaymentRoute'

export type { PaymentRouteProps } from './patterns/views/PaymentRoute'

/** Translation scheme. */
export const PaymentRoute = createPattern(PaymentRouteView)
