import { createPattern } from './patterns/Pattern'
import { OnboardPairView } from './patterns/views/OnboardPair'

export type { OnboardPairProps } from './patterns/views/OnboardPair'

/** Record comparison / Staff adaptation. */
export const OnboardPair = createPattern(OnboardPairView)
