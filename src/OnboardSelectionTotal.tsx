import { createPattern } from './patterns/Pattern'
import { OnboardSelectionTotalView } from './patterns/views/OnboardSelectionTotal'

export type { OnboardSelectionTotalProps } from './patterns/views/OnboardSelectionTotal'

/** Selection total / Staff adaptation. */
export const OnboardSelectionTotal = createPattern(OnboardSelectionTotalView)
