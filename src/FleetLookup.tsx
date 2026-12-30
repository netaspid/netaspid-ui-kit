import { createPattern } from './patterns/Pattern'
import { FleetLookupView } from './patterns/views/FleetLookup'

export type { FleetLookupProps } from './patterns/views/FleetLookup'

/** Item lookup / Fleet management. */
export const FleetLookup = createPattern(FleetLookupView)
