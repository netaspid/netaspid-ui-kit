import { createPattern } from './patterns/Pattern'
import { ValidationHintView } from './patterns/views/ValidationHint'

export type { ValidationHintProps } from './patterns/views/ValidationHint'

/** Symbols counter. */
export const ValidationHint = createPattern(ValidationHintView)
