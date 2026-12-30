import { createPattern } from './patterns/Pattern'
import { DevLookupView } from './patterns/views/DevLookup'

export type { DevLookupProps } from './patterns/views/DevLookup'

/** Item lookup / Development of software. */
export const DevLookup = createPattern(DevLookupView)
