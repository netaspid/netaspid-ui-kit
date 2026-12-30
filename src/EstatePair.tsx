import { createPattern } from './patterns/Pattern'
import { EstatePairView } from './patterns/views/EstatePair'

export type { EstatePairProps } from './patterns/views/EstatePair'

/** Record comparison / Real estate. */
export const EstatePair = createPattern(EstatePairView)
