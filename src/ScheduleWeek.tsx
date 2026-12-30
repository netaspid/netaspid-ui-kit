import { createPattern } from './patterns/Pattern'
import { ScheduleWeekView } from './patterns/views/ScheduleWeek'

export type { ScheduleWeekProps } from './patterns/views/ScheduleWeek'

/** Weekly regime. */
export const ScheduleWeek = createPattern(ScheduleWeekView)
