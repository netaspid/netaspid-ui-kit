import { createPattern } from './patterns/Pattern'
import { GrantConfirmButtonView } from './patterns/views/GrantConfirmButton'

export type { GrantConfirmButtonProps } from './patterns/views/GrantConfirmButton'

/** Confirmation / Grants. */
export const GrantConfirmButton = createPattern(GrantConfirmButtonView)
