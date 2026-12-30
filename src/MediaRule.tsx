import { createPattern } from './patterns/Pattern'
import { MediaRuleView } from './patterns/views/MediaRule'

export type { MediaRuleProps } from './patterns/views/MediaRule'

/** Selection rule / Media planning. */
export const MediaRule = createPattern(MediaRuleView)
