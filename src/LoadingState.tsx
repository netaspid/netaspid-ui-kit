import { createPattern } from './patterns/Pattern'
import { LoadingStateView } from './patterns/views/LoadingState'

export type { LoadingStateProps } from './patterns/views/LoadingState'

/** Loading. */
export const LoadingState = createPattern(LoadingStateView)
