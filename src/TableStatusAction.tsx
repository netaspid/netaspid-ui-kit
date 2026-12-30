import { createPattern } from './patterns/Pattern'
import { TableStatusActionView } from './patterns/views/TableStatusAction'

export type { TableStatusActionProps } from './patterns/views/TableStatusAction'

/** Status action / Restaurant. */
export const TableStatusAction = createPattern(TableStatusActionView)
