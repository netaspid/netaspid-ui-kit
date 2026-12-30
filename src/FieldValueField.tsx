import { createPattern } from './patterns/Pattern'
import { FieldValueFieldView } from './patterns/views/FieldValueField'

export type { FieldValueFieldProps } from './patterns/views/FieldValueField'

/** Baseline deviation / On-site service. */
export const FieldValueField = createPattern(FieldValueFieldView)
