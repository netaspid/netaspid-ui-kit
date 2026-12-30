import { createPattern } from './patterns/Pattern'
import { AuthorValueFieldView } from './patterns/views/AuthorValueField'

export type { AuthorValueFieldProps } from './patterns/views/AuthorValueField'

/** Baseline deviation / Publisher. */
export const AuthorValueField = createPattern(AuthorValueFieldView)
