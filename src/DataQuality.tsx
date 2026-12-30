import { createPattern } from './patterns/Pattern'
import { DataQualityView } from './patterns/views/DataQuality'

export type { DataQualityProps } from './patterns/views/DataQuality'

/** Verification of data. */
export const DataQuality = createPattern(DataQualityView)
