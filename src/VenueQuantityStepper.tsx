import { createPattern } from './patterns/Pattern'
import { VenueQuantityStepperView } from './patterns/views/VenueQuantityStepper'

export type { VenueQuantityStepperProps } from './patterns/views/VenueQuantityStepper'

/** Places / Tickets and events. */
export const VenueQuantityStepper = createPattern(VenueQuantityStepperView)
