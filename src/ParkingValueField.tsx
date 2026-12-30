import { createPattern } from './patterns/Pattern'
import { ParkingValueFieldView } from './patterns/views/ParkingValueField'

export type { ParkingValueFieldProps } from './patterns/views/ParkingValueField'

/** Baseline deviation / Parking. */
export const ParkingValueField = createPattern(ParkingValueFieldView)
