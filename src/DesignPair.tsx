import { createPattern } from './patterns/Pattern'
import { DesignPairView } from './patterns/views/DesignPair'

export type { DesignPairProps } from './patterns/views/DesignPair'

/** Record comparison / Designing. */
export const DesignPair = createPattern(DesignPairView)
