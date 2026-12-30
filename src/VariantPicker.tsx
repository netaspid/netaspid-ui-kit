import { createPattern } from './patterns/Pattern'
import { VariantPickerView } from './patterns/views/VariantPicker'

export type { VariantPickerProps } from './patterns/views/VariantPicker'

/** Options for goods. */
export const VariantPicker = createPattern(VariantPickerView)
