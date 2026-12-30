import { createPattern } from './patterns/Pattern'
import { WorkshopSignalView } from './patterns/views/WorkshopSignal'

export type { WorkshopSignalProps } from './patterns/views/WorkshopSignal'

/** Analytics dashboard / Production. */
export const WorkshopSignal = createPattern(WorkshopSignalView)
