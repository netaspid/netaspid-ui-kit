import { createPattern } from './patterns/Pattern'
import { LibraryMetricView } from './patterns/views/LibraryMetric'

export type { LibraryMetricProps } from './patterns/views/LibraryMetric'

/** Period indicator / Library. */
export const LibraryMetric = createPattern(LibraryMetricView)
