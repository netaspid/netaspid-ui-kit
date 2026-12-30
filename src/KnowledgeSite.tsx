import { createPattern } from './patterns/Pattern'
import { KnowledgeSiteView } from './patterns/views/KnowledgeSite'

export type { KnowledgeSiteProps } from './patterns/views/KnowledgeSite'

/** Website and magazine. */
export const KnowledgeSite = createPattern(KnowledgeSiteView)
