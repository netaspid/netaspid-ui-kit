import { createPattern } from './patterns/Pattern'
import { LocaleLookupView } from './patterns/views/LocaleLookup'

export type { LocaleLookupProps } from './patterns/views/LocaleLookup'

/** Item lookup / Translations. */
export const LocaleLookup = createPattern(LocaleLookupView)
