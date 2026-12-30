import { createPattern } from './patterns/Pattern'
import { SupplyQuantityStepperView } from './patterns/views/SupplyQuantityStepper'

export type { SupplyQuantityStepperProps } from './patterns/views/SupplyQuantityStepper'

/** Package size / Procurement. */
export const SupplyQuantityStepper = createPattern(SupplyQuantityStepperView)
