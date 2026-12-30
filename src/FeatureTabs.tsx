import { createPattern } from './patterns/Pattern'
import { FeatureTabsView } from './patterns/views/FeatureTabs'

export type { FeatureTabsProps } from './patterns/views/FeatureTabs'

/** Opportunity sections. */
export const FeatureTabs = createPattern(FeatureTabsView)
