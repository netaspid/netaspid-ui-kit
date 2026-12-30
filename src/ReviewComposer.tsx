import { createPattern } from './patterns/Pattern'
import { ReviewComposerView } from './patterns/views/ReviewComposer'

export type { ReviewComposerProps } from './patterns/views/ReviewComposer'

/** Order evaluation. */
export const ReviewComposer = createPattern(ReviewComposerView)
