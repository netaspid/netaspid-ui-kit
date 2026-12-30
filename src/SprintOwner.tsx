import { createPattern } from './patterns/Pattern'
import { SprintOwnerView } from './patterns/views/SprintOwner'

export type { SprintOwnerProps } from './patterns/views/SprintOwner'

/** Assignee selection / Team resources. */
export const SprintOwner = createPattern(SprintOwnerView)
