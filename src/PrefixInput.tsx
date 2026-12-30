import { createPattern } from './patterns/Pattern'
import { PrefixInputView } from './patterns/views/PrefixInput'

export type { PrefixInputProps } from './patterns/views/PrefixInput'

/** Static prefix. */
export const PrefixInput = createPattern(PrefixInputView)
