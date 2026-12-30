import { createPattern } from './patterns/Pattern'
import { TopicChipsView } from './patterns/views/TopicChips'

export type { TopicChipsProps } from './patterns/views/TopicChips'

/** Topics of publications. */
export const TopicChips = createPattern(TopicChipsView)
