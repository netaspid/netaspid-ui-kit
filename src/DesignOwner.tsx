import { createPattern } from './patterns/Pattern'
import { DesignOwnerView } from './patterns/views/DesignOwner'

export type { DesignOwnerProps } from './patterns/views/DesignOwner'

/** Assignee selection / Designing. */
export const DesignOwner = createPattern(DesignOwnerView)
