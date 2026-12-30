import { createPattern } from './patterns/Pattern'
import { ContentShareView } from './patterns/views/ContentShare'

export type { ContentShareProps } from './patterns/views/ContentShare'

/** Metric breakdown / Editorial. */
export const ContentShare = createPattern(ContentShareView)
