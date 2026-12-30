import { createPattern } from './patterns/Pattern'
import { DatasetSelectionTotalView } from './patterns/views/DatasetSelectionTotal'

export type { DatasetSelectionTotalProps } from './patterns/views/DatasetSelectionTotal'

/** Selection total / Data markup. */
export const DatasetSelectionTotal = createPattern(DatasetSelectionTotalView)
