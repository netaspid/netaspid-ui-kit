import { createPattern } from './patterns/Pattern'
import { SnackbarView } from './patterns/views/Snackbar'

export type { SnackbarProps } from './patterns/views/Snackbar'

/** Cancellation in notice. */
export const Snackbar = createPattern(SnackbarView)
