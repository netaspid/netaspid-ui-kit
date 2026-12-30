import { createPattern } from './patterns/Pattern'
import { ContractConfirmButtonView } from './patterns/views/ContractConfirmButton'

export type { ContractConfirmButtonProps } from './patterns/views/ContractConfirmButton'

/** Confirmation / Contracts. */
export const ContractConfirmButton = createPattern(ContractConfirmButtonView)
