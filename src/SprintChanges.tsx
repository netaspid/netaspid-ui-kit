import { createPattern } from './patterns/Pattern'
import { SprintChangesView } from './patterns/views/SprintChanges'

export type { SprintChangesProps } from './patterns/views/SprintChanges'

/** Change preview / Team resources. */
export const SprintChanges = createPattern(SprintChangesView)
