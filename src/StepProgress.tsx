import { createPattern } from './patterns/Pattern'
import { StepProgressView } from './patterns/views/StepProgress'

export type { StepProgressProps } from './patterns/views/StepProgress'

/** Stages of operation. */
export const StepProgress = createPattern(StepProgressView)
