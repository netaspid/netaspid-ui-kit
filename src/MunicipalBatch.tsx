import { createPattern } from './patterns/Pattern'
import { MunicipalBatchView } from './patterns/views/MunicipalBatch'

export type { MunicipalBatchProps } from './patterns/views/MunicipalBatch'

/** Batch operation / Urban services. */
export const MunicipalBatch = createPattern(MunicipalBatchView)
