import { createPattern } from './patterns/Pattern'
import { SportChangesView } from './patterns/views/SportChanges'

export type { SportChangesProps } from './patterns/views/SportChanges'

/** Change preview / Sports clubs. */
export const SportChanges = createPattern(SportChangesView)
