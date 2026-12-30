import { createPattern } from './patterns/Pattern'
import { ListView } from './patterns/views/List'

export type { ListProps } from './patterns/views/List'

/** Grouping list. */
export const List = createPattern(ListView)
