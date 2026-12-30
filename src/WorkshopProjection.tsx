import { createPattern } from './patterns/Pattern'
import { WorkshopProjectionView } from './patterns/views/WorkshopProjection'

export type { WorkshopProjectionProps } from './patterns/views/WorkshopProjection'

/** Period forecast / Production. */
export const WorkshopProjection = createPattern(WorkshopProjectionView)
