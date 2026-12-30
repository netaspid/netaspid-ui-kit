import { createPattern } from './patterns/Pattern'
import { DatasetChangesView } from './patterns/views/DatasetChanges'

export type { DatasetChangesProps } from './patterns/views/DatasetChanges'

/** Change preview / Data markup. */
export const DatasetChanges = createPattern(DatasetChangesView)
