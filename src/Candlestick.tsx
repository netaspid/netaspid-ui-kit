import { createPattern } from './patterns/Pattern'
import { CandlestickView } from './patterns/views/Candlestick'

export type { CandlestickProps } from './patterns/views/Candlestick'

/** Candle chart. */
export const Candlestick = createPattern(CandlestickView)
