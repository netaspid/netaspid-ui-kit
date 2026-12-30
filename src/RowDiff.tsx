import { createPattern } from './patterns/Pattern'
import { RowDiffView } from './patterns/views/RowDiff'

export type { RowDiffProps } from './patterns/views/RowDiff'

/** Version comparison. */
export const RowDiff = createPattern(RowDiffView)
