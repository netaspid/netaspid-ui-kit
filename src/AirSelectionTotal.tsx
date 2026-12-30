import { createPattern } from './patterns/Pattern'
import { AirSelectionTotalView } from './patterns/views/AirSelectionTotal'

export type { AirSelectionTotalProps } from './patterns/views/AirSelectionTotal'

/** Selection total / Air quality. */
export const AirSelectionTotal = createPattern(AirSelectionTotalView)
