import { createPattern } from './patterns/Pattern'
import { ContentStageRailView } from './patterns/views/ContentStageRail'

export type { ContentStageRailProps } from './patterns/views/ContentStageRail'

/** Transition / Editorial. */
export const ContentStageRail = createPattern(ContentStageRailView)
