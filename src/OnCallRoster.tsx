import { createPattern } from './patterns/Pattern'
import { OnCallRosterView } from './patterns/views/OnCallRoster'

export type { OnCallRosterProps } from './patterns/views/OnCallRoster'

/** Shift duty. */
export const OnCallRoster = createPattern(OnCallRosterView)
