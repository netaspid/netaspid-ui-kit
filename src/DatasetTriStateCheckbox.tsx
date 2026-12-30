import { createPattern } from './patterns/Pattern'
import { DatasetTriStateCheckboxView } from './patterns/views/DatasetTriStateCheckbox'

export type { DatasetTriStateCheckboxProps } from './patterns/views/DatasetTriStateCheckbox'

/** Review / Data markup. */
export const DatasetTriStateCheckbox = createPattern(DatasetTriStateCheckboxView)
