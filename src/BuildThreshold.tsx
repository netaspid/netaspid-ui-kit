import { createPattern } from './patterns/Pattern'
import { BuildThresholdView } from './patterns/views/BuildThreshold'

export type { BuildThresholdProps } from './patterns/views/BuildThreshold'

/** Threshold check / Assembling systems. */
export const BuildThreshold = createPattern(BuildThresholdView)
