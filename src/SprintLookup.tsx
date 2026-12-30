import { createPattern } from './patterns/Pattern'
import { SprintLookupView } from './patterns/views/SprintLookup'

export type { SprintLookupProps } from './patterns/views/SprintLookup'

/** Item lookup / Team resources. */
export const SprintLookup = createPattern(SprintLookupView)
