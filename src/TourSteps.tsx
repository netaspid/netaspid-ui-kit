import { createPattern } from './patterns/Pattern'
import { TourStepsView } from './patterns/views/TourSteps'

export type { TourStepsProps } from './patterns/views/TourSteps'

/** Product tour. */
export const TourSteps = createPattern(TourStepsView)
