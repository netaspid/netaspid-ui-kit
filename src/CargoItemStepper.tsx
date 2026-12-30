import { createPattern } from './patterns/Pattern'
import { CargoItemStepperView } from './patterns/views/CargoItemStepper'

export type { CargoItemStepperProps } from './patterns/views/CargoItemStepper'

/** Number of seats / Transportation. */
export const CargoItemStepper = createPattern(CargoItemStepperView)
