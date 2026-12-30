import { createPattern } from './patterns/Pattern'
import { WorkshopThresholdView } from './patterns/views/WorkshopThreshold'

export type { WorkshopThresholdProps } from './patterns/views/WorkshopThreshold'

/** Threshold check / Production. */
export const WorkshopThreshold = createPattern(WorkshopThresholdView)
