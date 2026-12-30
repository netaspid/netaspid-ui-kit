import { createPattern } from './patterns/Pattern'
import { MuseumPairView } from './patterns/views/MuseumPair'

export type { MuseumPairProps } from './patterns/views/MuseumPair'

/** Record comparison / Museum funds. */
export const MuseumPair = createPattern(MuseumPairView)
