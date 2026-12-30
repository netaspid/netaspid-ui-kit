import { createPattern } from './patterns/Pattern'
import { RepeaterFieldView } from './patterns/views/RepeaterField'

export type { RepeaterFieldProps } from './patterns/views/RepeaterField'

/** Repeatable fields. */
export const RepeaterField = createPattern(RepeaterFieldView)
