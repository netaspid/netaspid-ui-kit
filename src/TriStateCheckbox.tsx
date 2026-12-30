import { createPattern } from './patterns/Pattern'
import { TriStateCheckboxView } from './patterns/views/TriStateCheckbox'

export type { TriStateCheckboxProps } from './patterns/views/TriStateCheckbox'

/** Three-position flag. */
export const TriStateCheckbox = createPattern(TriStateCheckboxView)
