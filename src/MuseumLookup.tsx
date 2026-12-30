import { createPattern } from './patterns/Pattern'
import { MuseumLookupView } from './patterns/views/MuseumLookup'

export type { MuseumLookupProps } from './patterns/views/MuseumLookup'

/** Item lookup / Museum funds. */
export const MuseumLookup = createPattern(MuseumLookupView)
