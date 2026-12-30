import { createPattern } from './patterns/Pattern'
import { DevChangesView } from './patterns/views/DevChanges'

export type { DevChangesProps } from './patterns/views/DevChanges'

/** Change preview / Development of software. */
export const DevChanges = createPattern(DevChangesView)
