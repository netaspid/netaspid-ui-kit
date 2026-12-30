import { createPattern } from './patterns/Pattern'
import { AddressInputView } from './patterns/views/AddressInput'

export type { AddressInputProps } from './patterns/views/AddressInput'

/** Composite address. */
export const AddressInput = createPattern(AddressInputView)
