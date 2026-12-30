import { createPattern } from './patterns/Pattern'
import { DatasetOwnerView } from './patterns/views/DatasetOwner'

export type { DatasetOwnerProps } from './patterns/views/DatasetOwner'

/** Assignee selection / Data markup. */
export const DatasetOwner = createPattern(DatasetOwnerView)
