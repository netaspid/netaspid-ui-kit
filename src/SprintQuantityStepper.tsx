import { createPattern } from './patterns/Pattern'
import { SprintQuantityStepperView } from './patterns/views/SprintQuantityStepper'

export type { SprintQuantityStepperProps } from './patterns/views/SprintQuantityStepper'

/** Package size / Team resources. */
export const SprintQuantityStepper = createPattern(SprintQuantityStepperView)
