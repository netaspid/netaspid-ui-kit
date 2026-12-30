import { createPattern } from './patterns/Pattern'
import { TableProjectionView } from './patterns/views/TableProjection'

export type { TableProjectionProps } from './patterns/views/TableProjection'

/** Period forecast / Restaurant. */
export const TableProjection = createPattern(TableProjectionView)
