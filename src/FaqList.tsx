import { createPattern } from './patterns/Pattern'
import { FaqListView } from './patterns/views/FaqList'

export type { FaqListProps } from './patterns/views/FaqList'

/** Questions and answers. */
export const FaqList = createPattern(FaqListView)
