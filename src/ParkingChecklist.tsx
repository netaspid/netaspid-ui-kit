import { createPattern } from './patterns/Pattern'
import { ParkingChecklistView } from './patterns/views/ParkingChecklist'

export type { ParkingChecklistProps } from './patterns/views/ParkingChecklist'

/** Completeness check / Parking. */
export const ParkingChecklist = createPattern(ParkingChecklistView)
