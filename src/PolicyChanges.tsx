import { createPattern } from './patterns/Pattern'
import { PolicyChangesView } from './patterns/views/PolicyChanges'

export type { PolicyChangesProps } from './patterns/views/PolicyChanges'

/** Change preview / Insurance. */
export const PolicyChanges = createPattern(PolicyChangesView)
