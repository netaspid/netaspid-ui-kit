import { createPattern } from './patterns/Pattern'
import { OHLCView } from './patterns/views/OHLC'

export type { OHLCProps } from './patterns/views/OHLC'

/** Price touches. */
export const OHLC = createPattern(OHLCView)
