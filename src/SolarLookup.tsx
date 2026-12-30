import { createPattern } from './patterns/Pattern'
import { SolarLookupView } from './patterns/views/SolarLookup'

export type { SolarLookupProps } from './patterns/views/SolarLookup'

/** Item lookup / Solar power. */
export const SolarLookup = createPattern(SolarLookupView)
