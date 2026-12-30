import { createPattern } from './patterns/Pattern'
import { TowerOwnerView } from './patterns/views/TowerOwner'

export type { TowerOwnerProps } from './patterns/views/TowerOwner'

/** Assignee selection / Telecom. */
export const TowerOwner = createPattern(TowerOwnerView)
