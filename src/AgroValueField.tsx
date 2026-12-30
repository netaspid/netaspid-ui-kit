import { createPattern } from './patterns/Pattern'
import { AgroValueFieldView } from './patterns/views/AgroValueField'

export type { AgroValueFieldProps } from './patterns/views/AgroValueField'

/** Baseline deviation / Greenhouses. */
export const AgroValueField = createPattern(AgroValueFieldView)
