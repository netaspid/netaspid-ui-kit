import { createPattern } from './patterns/Pattern'
import { BulkActionsView } from './patterns/views/BulkActions'

export type { BulkActionsProps } from './patterns/views/BulkActions'

/** Sampling activities. */
export const BulkActions = createPattern(BulkActionsView)
