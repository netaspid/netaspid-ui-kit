import { createPattern } from './patterns/Pattern'
import { EmailInputView } from './patterns/views/EmailInput'

export type { EmailInputProps } from './patterns/views/EmailInput'

/** Postal address. */
export const EmailInput = createPattern(EmailInputView)
