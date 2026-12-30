import { createPattern } from './patterns/Pattern'
import { TableLookupView } from './patterns/views/TableLookup'

export type { TableLookupProps } from './patterns/views/TableLookup'

/** Item lookup / Restaurant. */
export const TableLookup = createPattern(TableLookupView)
