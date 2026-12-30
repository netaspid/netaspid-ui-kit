import { createPattern } from './patterns/Pattern'
import { AirLookupView } from './patterns/views/AirLookup'

export type { AirLookupProps } from './patterns/views/AirLookup'

/** Item lookup / Air quality. */
export const AirLookup = createPattern(AirLookupView)
