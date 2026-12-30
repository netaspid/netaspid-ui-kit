import { createPattern } from './patterns/Pattern'
import { OnboardProjectionView } from './patterns/views/OnboardProjection'

export type { OnboardProjectionProps } from './patterns/views/OnboardProjection'

/** Period forecast / Staff adaptation. */
export const OnboardProjection = createPattern(OnboardProjectionView)
