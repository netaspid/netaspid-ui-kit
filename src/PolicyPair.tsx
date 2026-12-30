import { createPattern } from './patterns/Pattern'
import { PolicyPairView } from './patterns/views/PolicyPair'

export type { PolicyPairProps } from './patterns/views/PolicyPair'

/** Record comparison / Insurance. */
export const PolicyPair = createPattern(PolicyPairView)
