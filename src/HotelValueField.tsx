import { createPattern } from './patterns/Pattern'
import { HotelValueFieldView } from './patterns/views/HotelValueField'

export type { HotelValueFieldProps } from './patterns/views/HotelValueField'

/** Baseline deviation / Hotels. */
export const HotelValueField = createPattern(HotelValueFieldView)
