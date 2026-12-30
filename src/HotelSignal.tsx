import { createPattern } from './patterns/Pattern'
import { HotelSignalView } from './patterns/views/HotelSignal'

export type { HotelSignalProps } from './patterns/views/HotelSignal'

/** Analytics dashboard / Hotels. */
export const HotelSignal = createPattern(HotelSignalView)
