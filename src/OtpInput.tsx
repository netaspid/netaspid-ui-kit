import { createPattern } from './patterns/Pattern'
import { OtpInputView } from './patterns/views/OtpInput'

export type { OtpInputProps } from './patterns/views/OtpInput'

/** Confirmation code. */
export const OtpInput = createPattern(OtpInputView)
