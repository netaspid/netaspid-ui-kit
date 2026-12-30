import { createPattern } from './patterns/Pattern'
import { ConfirmButtonView } from './patterns/views/ConfirmButton'

export type { ConfirmButtonProps } from './patterns/views/ConfirmButton'

/** Protected action. */
export const ConfirmButton = createPattern(ConfirmButtonView)
