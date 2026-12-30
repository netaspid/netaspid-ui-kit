import { createPattern } from './patterns/Pattern'
import { HotelChecklistView } from './patterns/views/HotelChecklist'

export type { HotelChecklistProps } from './patterns/views/HotelChecklist'

/** Completeness check / Hotels. */
export const HotelChecklist = createPattern(HotelChecklistView)
