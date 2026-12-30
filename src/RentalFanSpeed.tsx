import { createPattern } from './patterns/Pattern'
import { RentalFanSpeedView } from './patterns/views/RentalFanSpeed'

export type { RentalFanSpeedProps } from './patterns/views/RentalFanSpeed'

/** Regulator / Rental of equipment. */
export const RentalFanSpeed = createPattern(RentalFanSpeedView)
