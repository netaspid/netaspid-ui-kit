import { createPattern } from './patterns/Pattern'
import { FeatureGridView } from './patterns/views/FeatureGrid'

export type { FeatureGridProps } from './patterns/views/FeatureGrid'

/** Benefits grid. */
export const FeatureGrid = createPattern(FeatureGridView)
