import { createPattern } from './patterns/Pattern'
import { DatasetIdentityView } from './patterns/views/DatasetIdentity'

export type { DatasetIdentityProps } from './patterns/views/DatasetIdentity'

/** Item details / Data markup. */
export const DatasetIdentity = createPattern(DatasetIdentityView)
