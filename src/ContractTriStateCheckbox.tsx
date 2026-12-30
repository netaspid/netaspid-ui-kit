import { createPattern } from './patterns/Pattern'
import { ContractTriStateCheckboxView } from './patterns/views/ContractTriStateCheckbox'

export type { ContractTriStateCheckboxProps } from './patterns/views/ContractTriStateCheckbox'

/** Review / Contracts. */
export const ContractTriStateCheckbox = createPattern(ContractTriStateCheckboxView)
