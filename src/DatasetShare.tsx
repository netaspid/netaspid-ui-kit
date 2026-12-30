import { createPattern } from './patterns/Pattern'
import { DatasetShareView } from './patterns/views/DatasetShare'

export type { DatasetShareProps } from './patterns/views/DatasetShare'

/** Metric breakdown / Data markup. */
export const DatasetShare = createPattern(DatasetShareView)
