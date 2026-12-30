import { createPattern } from './patterns/Pattern'
import { CloudQuantityStepperView } from './patterns/views/CloudQuantityStepper'

export type { CloudQuantityStepperProps } from './patterns/views/CloudQuantityStepper'

/** Package size / Cloud resources. */
export const CloudQuantityStepper = createPattern(CloudQuantityStepperView)
