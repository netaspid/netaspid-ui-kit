import { createPattern } from './patterns/Pattern'
import { UnitInputView } from './patterns/views/UnitInput'

export type { UnitInputProps } from './patterns/views/UnitInput'

/** Size by unit. */
export const UnitInput = createPattern(UnitInputView)
