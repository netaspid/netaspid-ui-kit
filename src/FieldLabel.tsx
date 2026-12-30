import { createPattern } from './patterns/Pattern'
import { FieldLabelView } from './patterns/views/FieldLabel'

export type { FieldLabelProps } from './patterns/views/FieldLabel'

/** Signature with explanation. */
export const FieldLabel = createPattern(FieldLabelView)
