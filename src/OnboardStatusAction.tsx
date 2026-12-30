import { createPattern } from './patterns/Pattern'
import { OnboardStatusActionView } from './patterns/views/OnboardStatusAction'

export type { OnboardStatusActionProps } from './patterns/views/OnboardStatusAction'

/** Status action / Staff adaptation. */
export const OnboardStatusAction = createPattern(OnboardStatusActionView)
