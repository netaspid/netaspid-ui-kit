import { createPattern } from './patterns/Pattern'
import { DiscussionComposerView } from './patterns/views/DiscussionComposer'

export type { DiscussionComposerProps } from './patterns/views/DiscussionComposer'

/** Discussion of the article. */
export const DiscussionComposer = createPattern(DiscussionComposerView)
