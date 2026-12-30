import { createPattern } from './patterns/Pattern'
import { GrantThresholdView } from './patterns/views/GrantThreshold'

export type { GrantThresholdProps } from './patterns/views/GrantThreshold'

/** Threshold check / Grants. */
export const GrantThreshold = createPattern(GrantThresholdView)
