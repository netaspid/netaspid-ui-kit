import { createPattern } from './patterns/Pattern'
import { EstateChangesView } from './patterns/views/EstateChanges'

export type { EstateChangesProps } from './patterns/views/EstateChanges'

/** Change preview / Real estate. */
export const EstateChanges = createPattern(EstateChangesView)
