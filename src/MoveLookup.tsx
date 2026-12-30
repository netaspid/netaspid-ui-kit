import { createPattern } from './patterns/Pattern'
import { MoveLookupView } from './patterns/views/MoveLookup'

export type { MoveLookupProps } from './patterns/views/MoveLookup'

/** Item lookup / Relocations. */
export const MoveLookup = createPattern(MoveLookupView)
