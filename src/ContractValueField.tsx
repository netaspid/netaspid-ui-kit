import { createPattern } from './patterns/Pattern'
import { ContractValueFieldView } from './patterns/views/ContractValueField'

export type { ContractValueFieldProps } from './patterns/views/ContractValueField'

/** Baseline deviation / Contracts. */
export const ContractValueField = createPattern(ContractValueFieldView)
