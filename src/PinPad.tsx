import { createPattern } from './patterns/Pattern'
import { PinPadView } from './patterns/views/PinPad'

export type { PinPadProps } from './patterns/views/PinPad'

/** Screen-keyboard. */
export const PinPad = createPattern(PinPadView)
