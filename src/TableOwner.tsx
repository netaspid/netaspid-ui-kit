import { createPattern } from './patterns/Pattern'
import { TableOwnerView } from './patterns/views/TableOwner'

export type { TableOwnerProps } from './patterns/views/TableOwner'

/** Assignee selection / Restaurant. */
export const TableOwner = createPattern(TableOwnerView)
