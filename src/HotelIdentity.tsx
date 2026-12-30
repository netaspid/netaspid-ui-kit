import { createPattern } from './patterns/Pattern'
import { HotelIdentityView } from './patterns/views/HotelIdentity'

export type { HotelIdentityProps } from './patterns/views/HotelIdentity'

/** Item details / Hotels. */
export const HotelIdentity = createPattern(HotelIdentityView)
