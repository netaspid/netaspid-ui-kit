import { createPattern } from './patterns/Pattern'
import { SportThresholdView } from './patterns/views/SportThreshold'

export type { SportThresholdProps } from './patterns/views/SportThreshold'

/** Threshold check / Sports clubs. */
export const SportThreshold = createPattern(SportThresholdView)
