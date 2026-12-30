import { createPattern } from './patterns/Pattern'
import { CurrencyPairView } from './patterns/views/CurrencyPair'

export type { CurrencyPairProps } from './patterns/views/CurrencyPair'

/** Currency comparison. */
export const CurrencyPair = createPattern(CurrencyPairView)
