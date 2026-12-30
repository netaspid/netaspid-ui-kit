import { createPattern } from './patterns/Pattern'
import { EstateOwnerView } from './patterns/views/EstateOwner'

export type { EstateOwnerProps } from './patterns/views/EstateOwner'

/** Assignee selection / Real estate. */
export const EstateOwner = createPattern(EstateOwnerView)
