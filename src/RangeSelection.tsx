import { createPattern } from './patterns/Pattern'
import { RangeSelectionView } from './patterns/views/RangeSelection'

export type { RangeSelectionProps } from './patterns/views/RangeSelection'

/** Line range. */
export const RangeSelection = createPattern(RangeSelectionView)
