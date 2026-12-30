import { createPattern } from './patterns/Pattern'
import { LearningHubView } from './patterns/views/LearningHub'

export type { LearningHubProps } from './patterns/views/LearningHub'

/** Training. */
export const LearningHub = createPattern(LearningHubView)
