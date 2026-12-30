import { createPattern } from './patterns/Pattern'
import { DatasetPairView } from './patterns/views/DatasetPair'

export type { DatasetPairProps } from './patterns/views/DatasetPair'

/** Record comparison / Data markup. */
export const DatasetPair = createPattern(DatasetPairView)
