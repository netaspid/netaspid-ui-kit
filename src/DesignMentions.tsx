import { createPattern } from './patterns/Pattern'
import { DesignMentionsView } from './patterns/views/DesignMentions'

export type { DesignMentionsProps } from './patterns/views/DesignMentions'

/** Editing / Designing. */
export const DesignMentions = createPattern(DesignMentionsView)
