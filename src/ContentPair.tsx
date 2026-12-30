import { createPattern } from './patterns/Pattern'
import { ContentPairView } from './patterns/views/ContentPair'

export type { ContentPairProps } from './patterns/views/ContentPair'

/** Record comparison / Editorial. */
export const ContentPair = createPattern(ContentPairView)
