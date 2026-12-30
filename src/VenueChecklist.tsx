import { createPattern } from './patterns/Pattern'
import { VenueChecklistView } from './patterns/views/VenueChecklist'

export type { VenueChecklistProps } from './patterns/views/VenueChecklist'

/** Completeness check / Tickets and events. */
export const VenueChecklist = createPattern(VenueChecklistView)
