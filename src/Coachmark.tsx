import { createPattern } from './patterns/Pattern'
import { CoachmarkView } from './patterns/views/Coachmark'

export type { CoachmarkProps } from './patterns/views/Coachmark'

/** Teaching clue. */
export const Coachmark = createPattern(CoachmarkView)
