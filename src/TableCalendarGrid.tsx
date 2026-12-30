import { createPattern } from './patterns/Pattern'
import { TableCalendarGridView } from './patterns/views/TableCalendarGrid'

export type { TableCalendarGridProps } from './patterns/views/TableCalendarGrid'

/** Calendar / Restaurant. */
export const TableCalendarGrid = createPattern(TableCalendarGridView)
