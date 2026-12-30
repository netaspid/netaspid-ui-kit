import { createPattern } from './patterns/Pattern'
import { CheckoutFlowView } from './patterns/views/CheckoutFlow'

export type { CheckoutFlowProps } from './patterns/views/CheckoutFlow'

/** Checkout. */
export const CheckoutFlow = createPattern(CheckoutFlowView)
