import { createPattern } from './patterns/Pattern'
import { AgroThresholdView } from './patterns/views/AgroThreshold'

export type { AgroThresholdProps } from './patterns/views/AgroThreshold'

/** Threshold check / Greenhouses. */
export const AgroThreshold = createPattern(AgroThresholdView)
