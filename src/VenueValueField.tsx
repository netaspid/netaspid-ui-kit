import { createPattern } from './patterns/Pattern'
import { VenueValueFieldView } from './patterns/views/VenueValueField'

export type { VenueValueFieldProps } from './patterns/views/VenueValueField'

/** Baseline deviation / Tickets and events. */
export const VenueValueField = createPattern(VenueValueFieldView)
