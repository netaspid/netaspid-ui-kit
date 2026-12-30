import { createPattern } from './patterns/Pattern'
import { SupportValueFieldView } from './patterns/views/SupportValueField'

export type { SupportValueFieldProps } from './patterns/views/SupportValueField'

/** Baseline deviation / Support. */
export const SupportValueField = createPattern(SupportValueFieldView)
