import { createPattern } from './patterns/Pattern'
import { CreditBalanceView } from './patterns/views/CreditBalance'

export type { CreditBalanceProps } from './patterns/views/CreditBalance'

/** Package balance. */
export const CreditBalance = createPattern(CreditBalanceView)
