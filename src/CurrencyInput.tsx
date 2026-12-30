import { createPattern } from './patterns/Pattern'
import { CurrencyInputView } from './patterns/views/CurrencyInput'

export type { CurrencyInputProps } from './patterns/views/CurrencyInput'

/** The money field. */
export const CurrencyInput = createPattern(CurrencyInputView)
