import { createPattern } from './patterns/Pattern'
import { PortThresholdView } from './patterns/views/PortThreshold'

export type { PortThresholdProps } from './patterns/views/PortThreshold'

/** Threshold check / Maritime logistics. */
export const PortThreshold = createPattern(PortThresholdView)
