import { createPattern } from './patterns/Pattern'
import { WaterLookupView } from './patterns/views/WaterLookup'

export type { WaterLookupProps } from './patterns/views/WaterLookup'

/** Item lookup / Water supply. */
export const WaterLookup = createPattern(WaterLookupView)
