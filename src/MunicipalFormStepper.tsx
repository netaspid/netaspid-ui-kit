import { createPattern } from './patterns/Pattern'
import { MunicipalFormStepperView } from './patterns/views/MunicipalFormStepper'

export type { MunicipalFormStepperProps } from './patterns/views/MunicipalFormStepper'

/** Stages / Urban services. */
export const MunicipalFormStepper = createPattern(MunicipalFormStepperView)
