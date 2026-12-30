import { createPattern } from './patterns/Pattern'
import { AudienceTabsView } from './patterns/views/AudienceTabs'

export type { AudienceTabsProps } from './patterns/views/AudienceTabs'

/** Personal submission. */
export const AudienceTabs = createPattern(AudienceTabsView)
