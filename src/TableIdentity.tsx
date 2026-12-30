import { createPattern } from './patterns/Pattern'
import { TableIdentityView } from './patterns/views/TableIdentity'

export type { TableIdentityProps } from './patterns/views/TableIdentity'

/** Item details / Restaurant. */
export const TableIdentity = createPattern(TableIdentityView)
