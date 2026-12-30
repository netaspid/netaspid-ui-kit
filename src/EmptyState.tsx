import { createPattern } from './patterns/Pattern'
import { EmptyStateView } from './patterns/views/EmptyState'

export type { EmptyStateProps } from './patterns/views/EmptyState'

/** Empty sampling. */
export const EmptyState = createPattern(EmptyStateView)
