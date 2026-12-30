import { createPattern } from './patterns/Pattern'
import { WaitlistView } from './patterns/views/Waitlist'

export type { WaitlistProps } from './patterns/views/Waitlist'

/** Waiting list. */
export const Waitlist = createPattern(WaitlistView)
