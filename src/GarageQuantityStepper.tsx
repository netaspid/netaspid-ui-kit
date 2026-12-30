import { createPattern } from './patterns/Pattern'
import { GarageQuantityStepperView } from './patterns/views/GarageQuantityStepper'

export type { GarageQuantityStepperProps } from './patterns/views/GarageQuantityStepper'

/** Places / Autoservice. */
export const GarageQuantityStepper = createPattern(GarageQuantityStepperView)
