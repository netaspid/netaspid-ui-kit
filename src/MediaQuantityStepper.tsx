import { createPattern } from './patterns/Pattern'
import { MediaQuantityStepperView } from './patterns/views/MediaQuantityStepper'

export type { MediaQuantityStepperProps } from './patterns/views/MediaQuantityStepper'

/** Package size / Media planning. */
export const MediaQuantityStepper = createPattern(MediaQuantityStepperView)
