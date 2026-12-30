import { createPattern } from './patterns/Pattern'
import { DatasetValueFieldView } from './patterns/views/DatasetValueField'

export type { DatasetValueFieldProps } from './patterns/views/DatasetValueField'

/** Baseline deviation / Data markup. */
export const DatasetValueField = createPattern(DatasetValueFieldView)
