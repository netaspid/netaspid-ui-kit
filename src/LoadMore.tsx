import { createPattern } from './patterns/Pattern'
import { LoadMoreView } from './patterns/views/LoadMore'

export type { LoadMoreProps } from './patterns/views/LoadMore'

/** Reloading. */
export const LoadMore = createPattern(LoadMoreView)
