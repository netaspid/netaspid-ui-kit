import { createPattern } from './patterns/Pattern'
import { ContractPersonPickerView } from './patterns/views/ContractPersonPicker'

export type { ContractPersonPickerProps } from './patterns/views/ContractPersonPicker'

/** Expert / Contracts. */
export const ContractPersonPicker = createPattern(ContractPersonPickerView)
