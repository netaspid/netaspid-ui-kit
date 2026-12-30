import { createPattern } from './patterns/Pattern'
import { WatchListView } from './patterns/views/WatchList'

export type { WatchListProps } from './patterns/views/WatchList'

/** Observation procedures. */
export const WatchList = createPattern(WatchListView)
