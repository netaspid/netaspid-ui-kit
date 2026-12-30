import { createPattern } from './patterns/Pattern'
import { ContentValueFieldView } from './patterns/views/ContentValueField'

export type { ContentValueFieldProps } from './patterns/views/ContentValueField'

/** Baseline deviation / Editorial. */
export const ContentValueField = createPattern(ContentValueFieldView)
