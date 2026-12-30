import { createPattern } from './patterns/Pattern'
import { CacheTiersView } from './patterns/views/CacheTiers'

export type { CacheTiersProps } from './patterns/views/CacheTiers'

/** Cache levels. */
export const CacheTiers = createPattern(CacheTiersView)
