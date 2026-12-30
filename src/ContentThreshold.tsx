import { createPattern } from './patterns/Pattern'
import { ContentThresholdView } from './patterns/views/ContentThreshold'

export type { ContentThresholdProps } from './patterns/views/ContentThreshold'

/** Threshold check / Editorial. */
export const ContentThreshold = createPattern(ContentThresholdView)
