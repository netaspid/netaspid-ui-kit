import { createPattern } from './patterns/Pattern'
import { GroupedRowsView } from './patterns/views/GroupedRows'

export type { GroupedRowsProps } from './patterns/views/GroupedRows'

/** Table sections. */
export const GroupedRows = createPattern(GroupedRowsView)
