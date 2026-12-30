import { createPattern } from './patterns/Pattern'
import { BentoFeatureView } from './patterns/views/BentoFeature'

export type { BentoFeatureProps } from './patterns/views/BentoFeature'

/** Modular showcase. */
export const BentoFeature = createPattern(BentoFeatureView)
