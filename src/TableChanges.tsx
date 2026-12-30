import { createPattern } from './patterns/Pattern'
import { TableChangesView } from './patterns/views/TableChanges'

export type { TableChangesProps } from './patterns/views/TableChanges'

/** Change preview / Restaurant. */
export const TableChanges = createPattern(TableChangesView)
