import { createPattern } from './patterns/Pattern'
import { RailSelectionTotalView } from './patterns/views/RailSelectionTotal'

export type { RailSelectionTotalProps } from './patterns/views/RailSelectionTotal'

/** Selection total / The railway. */
export const RailSelectionTotal = createPattern(RailSelectionTotalView)
