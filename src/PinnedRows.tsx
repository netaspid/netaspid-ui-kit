import { createPattern } from './patterns/Pattern'
import { PinnedRowsView } from './patterns/views/PinnedRows'

export type { PinnedRowsProps } from './patterns/views/PinnedRows'

/** Fixed records. */
export const PinnedRows = createPattern(PinnedRowsView)
