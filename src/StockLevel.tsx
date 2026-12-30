import { createPattern } from './patterns/Pattern'
import { StockLevelView } from './patterns/views/StockLevel'

export type { StockLevelProps } from './patterns/views/StockLevel'

/** Residue of goods. */
export const StockLevel = createPattern(StockLevelView)
