import { createPattern } from './patterns/Pattern'
import { ScrollSpyView } from './patterns/views/ScrollSpy'

export type { ScrollSpyProps } from './patterns/views/ScrollSpy'

/** Section tracking. */
export const ScrollSpy = createPattern(ScrollSpyView)
