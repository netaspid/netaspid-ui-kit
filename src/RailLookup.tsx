import { createPattern } from './patterns/Pattern'
import { RailLookupView } from './patterns/views/RailLookup'

export type { RailLookupProps } from './patterns/views/RailLookup'

/** Item lookup / The railway. */
export const RailLookup = createPattern(RailLookupView)
