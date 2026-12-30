import { createPattern } from './patterns/Pattern'
import { PageContentsView } from './patterns/views/PageContents'

export type { PageContentsProps } from './patterns/views/PageContents'

/** Table of contents. */
export const PageContents = createPattern(PageContentsView)
