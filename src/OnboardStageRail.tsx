import { createPattern } from './patterns/Pattern'
import { OnboardStageRailView } from './patterns/views/OnboardStageRail'

export type { OnboardStageRailProps } from './patterns/views/OnboardStageRail'

/** Transition / Staff adaptation. */
export const OnboardStageRail = createPattern(OnboardStageRailView)
