import { createPattern } from './patterns/Pattern'
import { DataGridView } from './patterns/views/DataGrid'

export type { DataGridProps } from './patterns/views/DataGrid'

/** Sortable data grid. */
export const DataGrid = createPattern(DataGridView)
