import { createPattern } from './patterns/Pattern'
import { RentalValueFieldView } from './patterns/views/RentalValueField'

export type { RentalValueFieldProps } from './patterns/views/RentalValueField'

/** Baseline deviation / Rental of equipment. */
export const RentalValueField = createPattern(RentalValueFieldView)
