import { createPattern } from './patterns/Pattern'
import { VenueLookupView } from './patterns/views/VenueLookup'

export type { VenueLookupProps } from './patterns/views/VenueLookup'

/** Item lookup / Tickets and events. */
export const VenueLookup = createPattern(VenueLookupView)
