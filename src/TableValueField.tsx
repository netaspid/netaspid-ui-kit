import { createPattern } from './patterns/Pattern'
import { TableValueFieldView } from './patterns/views/TableValueField'

export type { TableValueFieldProps } from './patterns/views/TableValueField'

/** Baseline deviation / Restaurant. */
export const TableValueField = createPattern(TableValueFieldView)
