import { createPattern } from './patterns/Pattern'
import { SportLookupView } from './patterns/views/SportLookup'

export type { SportLookupProps } from './patterns/views/SportLookup'

/** Item lookup / Sports clubs. */
export const SportLookup = createPattern(SportLookupView)
