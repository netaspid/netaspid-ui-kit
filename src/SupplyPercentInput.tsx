import { createPattern } from './patterns/Pattern'
import { SupplyPercentInputView } from './patterns/views/SupplyPercentInput'

export type { SupplyPercentInputProps } from './patterns/views/SupplyPercentInput'

/** Share / Procurement. */
export const SupplyPercentInput = createPattern(SupplyPercentInputView)
