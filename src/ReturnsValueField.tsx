import { createPattern } from './patterns/Pattern'
import { ReturnsValueFieldView } from './patterns/views/ReturnsValueField'

export type { ReturnsValueFieldProps } from './patterns/views/ReturnsValueField'

/** Baseline deviation / Reverse logistics. */
export const ReturnsValueField = createPattern(ReturnsValueFieldView)
