import { createPattern } from './patterns/Pattern'
import { WorkshopStatusActionView } from './patterns/views/WorkshopStatusAction'

export type { WorkshopStatusActionProps } from './patterns/views/WorkshopStatusAction'

/** Status action / Production. */
export const WorkshopStatusAction = createPattern(WorkshopStatusActionView)
