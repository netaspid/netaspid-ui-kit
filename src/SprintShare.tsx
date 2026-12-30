import { createPattern } from './patterns/Pattern'
import { SprintShareView } from './patterns/views/SprintShare'

export type { SprintShareProps } from './patterns/views/SprintShare'

/** Metric breakdown / Team resources. */
export const SprintShare = createPattern(SprintShareView)
