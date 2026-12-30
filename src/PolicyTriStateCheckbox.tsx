import { createPattern } from './patterns/Pattern'
import { PolicyTriStateCheckboxView } from './patterns/views/PolicyTriStateCheckbox'

export type { PolicyTriStateCheckboxProps } from './patterns/views/PolicyTriStateCheckbox'

/** Review / Insurance. */
export const PolicyTriStateCheckbox = createPattern(PolicyTriStateCheckboxView)
