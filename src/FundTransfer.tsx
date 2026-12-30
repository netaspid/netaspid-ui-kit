import { createPattern } from './patterns/Pattern'
import { FundTransferView } from './patterns/views/FundTransfer'

export type { FundTransferProps } from './patterns/views/FundTransfer'

/** Ownership transfer / Charity. */
export const FundTransfer = createPattern(FundTransferView)
