import { createPattern } from './patterns/Pattern'
import { GrantChangesView } from './patterns/views/GrantChanges'

export type { GrantChangesProps } from './patterns/views/GrantChanges'

/** Change preview / Grants. */
export const GrantChanges = createPattern(GrantChangesView)
