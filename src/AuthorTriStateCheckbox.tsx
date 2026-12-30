import { createPattern } from './patterns/Pattern'
import { AuthorTriStateCheckboxView } from './patterns/views/AuthorTriStateCheckbox'

export type { AuthorTriStateCheckboxProps } from './patterns/views/AuthorTriStateCheckbox'

/** Review / Publisher. */
export const AuthorTriStateCheckbox = createPattern(AuthorTriStateCheckboxView)
