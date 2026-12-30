import { createPattern } from './patterns/Pattern'
import { ShiftRosterView } from './patterns/views/ShiftRoster'

export type { ShiftRosterProps } from './patterns/views/ShiftRoster'

/** Schedule of duty. */
export const ShiftRoster = createPattern(ShiftRosterView)
