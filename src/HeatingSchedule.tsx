import { createPattern } from './patterns/Pattern'
import { HeatingScheduleView } from './patterns/views/HeatingSchedule'

export type { HeatingScheduleProps } from './patterns/views/HeatingSchedule'

/** Heating mode. */
export const HeatingSchedule = createPattern(HeatingScheduleView)
