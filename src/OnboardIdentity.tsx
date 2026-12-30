import { createPattern } from './patterns/Pattern'
import { OnboardIdentityView } from './patterns/views/OnboardIdentity'

export type { OnboardIdentityProps } from './patterns/views/OnboardIdentity'

/** Item details / Staff adaptation. */
export const OnboardIdentity = createPattern(OnboardIdentityView)
