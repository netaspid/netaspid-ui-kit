import { createPattern } from './patterns/Pattern'
import { DatasetProjectionView } from './patterns/views/DatasetProjection'

export type { DatasetProjectionProps } from './patterns/views/DatasetProjection'

/** Period forecast / Data markup. */
export const DatasetProjection = createPattern(DatasetProjectionView)
