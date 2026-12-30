import { createPattern } from './patterns/Pattern'
import { AuthorThresholdView } from './patterns/views/AuthorThreshold'

export type { AuthorThresholdProps } from './patterns/views/AuthorThreshold'

/** Threshold check / Publisher. */
export const AuthorThreshold = createPattern(AuthorThresholdView)
