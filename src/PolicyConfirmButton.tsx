import { createPattern } from './patterns/Pattern'
import { PolicyConfirmButtonView } from './patterns/views/PolicyConfirmButton'

export type { PolicyConfirmButtonProps } from './patterns/views/PolicyConfirmButton'

/** Confirmation / Insurance. */
export const PolicyConfirmButton = createPattern(PolicyConfirmButtonView)
