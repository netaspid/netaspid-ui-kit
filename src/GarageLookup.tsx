import { createPattern } from './patterns/Pattern'
import { GarageLookupView } from './patterns/views/GarageLookup'

export type { GarageLookupProps } from './patterns/views/GarageLookup'

/** Item lookup / Autoservice. */
export const GarageLookup = createPattern(GarageLookupView)
