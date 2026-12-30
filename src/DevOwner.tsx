import { createPattern } from './patterns/Pattern'
import { DevOwnerView } from './patterns/views/DevOwner'

export type { DevOwnerProps } from './patterns/views/DevOwner'

/** Assignee selection / Development of software. */
export const DevOwner = createPattern(DevOwnerView)
