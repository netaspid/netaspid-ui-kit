import { createPattern } from './patterns/Pattern'
import { RailValueFieldView } from './patterns/views/RailValueField'

export type { RailValueFieldProps } from './patterns/views/RailValueField'

/** Baseline deviation / The railway. */
export const RailValueField = createPattern(RailValueFieldView)
