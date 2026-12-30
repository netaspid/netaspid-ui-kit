import { createPattern } from './patterns/Pattern'
import { ActivityFeedView } from './patterns/views/ActivityFeed'

export type { ActivityFeedProps } from './patterns/views/ActivityFeed'

/** Activity history. */
export const ActivityFeed = createPattern(ActivityFeedView)
