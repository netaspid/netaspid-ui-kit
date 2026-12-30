import { createPattern } from './patterns/Pattern'
import { MoveThresholdView } from './patterns/views/MoveThreshold'

export type { MoveThresholdProps } from './patterns/views/MoveThreshold'

/** Threshold check / Relocations. */
export const MoveThreshold = createPattern(MoveThresholdView)
