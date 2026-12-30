import { createPattern } from './patterns/Pattern'
import { LocalePairView } from './patterns/views/LocalePair'

export type { LocalePairProps } from './patterns/views/LocalePair'

/** Record comparison / Translations. */
export const LocalePair = createPattern(LocalePairView)
