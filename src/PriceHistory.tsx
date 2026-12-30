import { createPattern } from './patterns/Pattern'
import { PriceHistoryView } from './patterns/views/PriceHistory'

export type { PriceHistoryProps } from './patterns/views/PriceHistory'

/** History of price. */
export const PriceHistory = createPattern(PriceHistoryView)
