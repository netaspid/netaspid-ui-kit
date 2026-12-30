import { createPattern } from './patterns/Pattern'
import { OnboardShareView } from './patterns/views/OnboardShare'

export type { OnboardShareProps } from './patterns/views/OnboardShare'

/** Metric breakdown / Staff adaptation. */
export const OnboardShare = createPattern(OnboardShareView)
