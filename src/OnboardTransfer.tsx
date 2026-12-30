import { createPattern } from './patterns/Pattern'
import { OnboardTransferView } from './patterns/views/OnboardTransfer'

export type { OnboardTransferProps } from './patterns/views/OnboardTransfer'

/** Ownership transfer / Staff adaptation. */
export const OnboardTransfer = createPattern(OnboardTransferView)
