import { createPattern } from './patterns/Pattern'
import { WorkshopShareView } from './patterns/views/WorkshopShare'

export type { WorkshopShareProps } from './patterns/views/WorkshopShare'

/** Metric breakdown / Production. */
export const WorkshopShare = createPattern(WorkshopShareView)
