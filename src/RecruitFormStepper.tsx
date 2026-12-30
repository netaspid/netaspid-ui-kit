import { createPattern } from './patterns/Pattern'
import { RecruitFormStepperView } from './patterns/views/RecruitFormStepper'

export type { RecruitFormStepperProps } from './patterns/views/RecruitFormStepper'

/** Stages / Staff selection. */
export const RecruitFormStepper = createPattern(RecruitFormStepperView)
