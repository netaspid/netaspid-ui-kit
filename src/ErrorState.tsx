import { createPattern } from './patterns/Pattern'
import { ErrorStateView } from './patterns/views/ErrorState'

export type { ErrorStateProps } from './patterns/views/ErrorState'

/** Mistake. */
export const ErrorState = createPattern(ErrorStateView)
