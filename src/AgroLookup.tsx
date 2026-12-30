import { createPattern } from './patterns/Pattern'
import { AgroLookupView } from './patterns/views/AgroLookup'

export type { AgroLookupProps } from './patterns/views/AgroLookup'

/** Item lookup / Greenhouses. */
export const AgroLookup = createPattern(AgroLookupView)
