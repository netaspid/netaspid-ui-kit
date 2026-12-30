import { createPattern } from './patterns/Pattern'
import { HotelQuantityStepperView } from './patterns/views/HotelQuantityStepper'

export type { HotelQuantityStepperProps } from './patterns/views/HotelQuantityStepper'

/** Places / Hotels. */
export const HotelQuantityStepper = createPattern(HotelQuantityStepperView)
