import { createPattern } from './patterns/Pattern'
import { GrantTriStateCheckboxView } from './patterns/views/GrantTriStateCheckbox'

export type { GrantTriStateCheckboxProps } from './patterns/views/GrantTriStateCheckbox'

/** Review / Grants. */
export const GrantTriStateCheckbox = createPattern(GrantTriStateCheckboxView)
