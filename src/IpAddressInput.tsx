import { createPattern } from './patterns/Pattern'
import { IpAddressInputView } from './patterns/views/IpAddressInput'

export type { IpAddressInputProps } from './patterns/views/IpAddressInput'

/** Network address. */
export const IpAddressInput = createPattern(IpAddressInputView)
