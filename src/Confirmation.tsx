import { createPattern } from './patterns/Pattern'
import { ConfirmationView } from './patterns/views/Confirmation'

export type { ConfirmationProps } from './patterns/views/Confirmation'

/** Confirmation. */
export const Confirmation = createPattern(ConfirmationView)
