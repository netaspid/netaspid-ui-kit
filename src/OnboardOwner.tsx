import { createPattern } from './patterns/Pattern'
import { OnboardOwnerView } from './patterns/views/OnboardOwner'

export type { OnboardOwnerProps } from './patterns/views/OnboardOwner'

/** Assignee selection / Staff adaptation. */
export const OnboardOwner = createPattern(OnboardOwnerView)
