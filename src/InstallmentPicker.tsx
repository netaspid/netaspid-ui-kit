import { createPattern } from './patterns/Pattern'
import { InstallmentPickerView } from './patterns/views/InstallmentPicker'

export type { InstallmentPickerProps } from './patterns/views/InstallmentPicker'

/** Term of payment. */
export const InstallmentPicker = createPattern(InstallmentPickerView)
