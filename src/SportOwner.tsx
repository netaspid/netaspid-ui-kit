import { createPattern } from './patterns/Pattern'
import { SportOwnerView } from './patterns/views/SportOwner'

export type { SportOwnerProps } from './patterns/views/SportOwner'

/** Assignee selection / Sports clubs. */
export const SportOwner = createPattern(SportOwnerView)
