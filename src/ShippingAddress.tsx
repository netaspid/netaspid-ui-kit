import { createPattern } from './patterns/Pattern'
import { ShippingAddressView } from './patterns/views/ShippingAddress'

export type { ShippingAddressProps } from './patterns/views/ShippingAddress'

/** Address of receipt. */
export const ShippingAddress = createPattern(ShippingAddressView)
