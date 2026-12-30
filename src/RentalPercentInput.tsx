import { createPattern } from './patterns/Pattern'
import { RentalPercentInputView } from './patterns/views/RentalPercentInput'

export type { RentalPercentInputProps } from './patterns/views/RentalPercentInput'

/** Share / Rental of equipment. */
export const RentalPercentInput = createPattern(RentalPercentInputView)
