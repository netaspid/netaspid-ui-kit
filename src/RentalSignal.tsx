import { createPattern } from './patterns/Pattern'
import { RentalSignalView } from './patterns/views/RentalSignal'

export type { RentalSignalProps } from './patterns/views/RentalSignal'

/** Analytics dashboard / Rental of equipment. */
export const RentalSignal = createPattern(RentalSignalView)
