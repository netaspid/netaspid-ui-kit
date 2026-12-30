import { createPattern } from './patterns/Pattern'
import { RangeBarsView } from './patterns/views/RangeBars'

export type { RangeBarsProps } from './patterns/views/RangeBars'

/** Value intervals. */
export const RangeBars = createPattern(RangeBarsView)
