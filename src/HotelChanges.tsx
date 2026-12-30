import { createPattern } from './patterns/Pattern'
import { HotelChangesView } from './patterns/views/HotelChanges'

export type { HotelChangesProps } from './patterns/views/HotelChanges'

/** Change preview / Hotels. */
export const HotelChanges = createPattern(HotelChangesView)
