import { createPattern } from './patterns/Pattern'
import { PolicyValueFieldView } from './patterns/views/PolicyValueField'

export type { PolicyValueFieldProps } from './patterns/views/PolicyValueField'

/** Baseline deviation / Insurance. */
export const PolicyValueField = createPattern(PolicyValueFieldView)
