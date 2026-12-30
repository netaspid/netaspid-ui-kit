import { createPattern } from './patterns/Pattern'
import { RepairFormStepperView } from './patterns/views/RepairFormStepper'

export type { RepairFormStepperProps } from './patterns/views/RepairFormStepper'

/** Stages / Repair of machinery. */
export const RepairFormStepper = createPattern(RepairFormStepperView)
