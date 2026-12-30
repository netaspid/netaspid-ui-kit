import { createPattern } from './patterns/Pattern'
import { HotelLookupView } from './patterns/views/HotelLookup'

export type { HotelLookupProps } from './patterns/views/HotelLookup'

/** Item lookup / Hotels. */
export const HotelLookup = createPattern(HotelLookupView)
