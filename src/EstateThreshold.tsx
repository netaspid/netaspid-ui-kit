import { createPattern } from './patterns/Pattern'
import { EstateThresholdView } from './patterns/views/EstateThreshold'

export type { EstateThresholdProps } from './patterns/views/EstateThreshold'

/** Threshold check / Real estate. */
export const EstateThreshold = createPattern(EstateThresholdView)
