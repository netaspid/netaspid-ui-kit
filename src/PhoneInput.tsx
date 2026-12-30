import { createPattern } from './patterns/Pattern'
import { PhoneInputView } from './patterns/views/PhoneInput'

export type { PhoneInputProps } from './patterns/views/PhoneInput'

/** Phone number. */
export const PhoneInput = createPattern(PhoneInputView)
