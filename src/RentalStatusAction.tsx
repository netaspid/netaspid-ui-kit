import { createPattern } from './patterns/Pattern'
import { RentalStatusActionView } from './patterns/views/RentalStatusAction'

export type { RentalStatusActionProps } from './patterns/views/RentalStatusAction'

/** Status action / Rental of equipment. */
export const RentalStatusAction = createPattern(RentalStatusActionView)
