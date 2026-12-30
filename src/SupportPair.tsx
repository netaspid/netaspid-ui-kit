import { createPattern } from './patterns/Pattern'
import { SupportPairView } from './patterns/views/SupportPair'

export type { SupportPairProps } from './patterns/views/SupportPair'

/** Record comparison / Support. */
export const SupportPair = createPattern(SupportPairView)
