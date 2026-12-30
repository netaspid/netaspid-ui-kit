import { createPattern } from './patterns/Pattern'
import { DistributionStripView } from './patterns/views/DistributionStrip'

export type { DistributionStripProps } from './patterns/views/DistributionStrip'

/** Scattering by sample. */
export const DistributionStrip = createPattern(DistributionStripView)
