import { createPattern } from './patterns/Pattern'
import { DatasetLookupView } from './patterns/views/DatasetLookup'

export type { DatasetLookupProps } from './patterns/views/DatasetLookup'

/** Item lookup / Data markup. */
export const DatasetLookup = createPattern(DatasetLookupView)
