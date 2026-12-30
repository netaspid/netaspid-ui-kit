import { createPattern } from './patterns/Pattern'
import { FollowUpView } from './patterns/views/FollowUp'

export type { FollowUpProps } from './patterns/views/FollowUp'

/** Time of contact. */
export const FollowUp = createPattern(FollowUpView)
