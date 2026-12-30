import { createPattern } from './patterns/Pattern'
import { FreeShippingView } from './patterns/views/FreeShipping'

export type { FreeShippingProps } from './patterns/views/FreeShipping'

/** Until free delivery. */
export const FreeShipping = createPattern(FreeShippingView)
