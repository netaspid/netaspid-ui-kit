import { createPattern } from './patterns/Pattern'
import { PaymentPickerView } from './patterns/views/PaymentPicker'

export type { PaymentPickerProps } from './patterns/views/PaymentPicker'

/** Payment method. */
export const PaymentPicker = createPattern(PaymentPickerView)
