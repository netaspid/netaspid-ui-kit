import { createPattern } from './patterns/Pattern'
import { ContractTransferView } from './patterns/views/ContractTransfer'

export type { ContractTransferProps } from './patterns/views/ContractTransfer'

/** Ownership transfer / Contracts. */
export const ContractTransfer = createPattern(ContractTransferView)
