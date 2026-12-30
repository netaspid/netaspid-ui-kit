import { createPattern } from './patterns/Pattern'
import { GrantValueFieldView } from './patterns/views/GrantValueField'

export type { GrantValueFieldProps } from './patterns/views/GrantValueField'

/** Baseline deviation / Grants. */
export const GrantValueField = createPattern(GrantValueFieldView)
