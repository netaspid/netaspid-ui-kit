import { createPattern } from './patterns/Pattern'
import { CourseQuantityStepperView } from './patterns/views/CourseQuantityStepper'

export type { CourseQuantityStepperProps } from './patterns/views/CourseQuantityStepper'

/** Places / Online learning. */
export const CourseQuantityStepper = createPattern(CourseQuantityStepperView)
