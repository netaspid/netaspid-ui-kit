import { createPattern } from './patterns/Pattern'
import { VenueChangesView } from './patterns/views/VenueChanges'

export type { VenueChangesProps } from './patterns/views/VenueChanges'

/** Change preview / Tickets and events. */
export const VenueChanges = createPattern(VenueChangesView)
