import { createPattern } from './patterns/Pattern'
import { RobotJournalView } from './patterns/views/RobotJournal'

export type { RobotJournalProps } from './patterns/views/RobotJournal'

/** Route history / Robotics. */
export const RobotJournal = createPattern(RobotJournalView)
