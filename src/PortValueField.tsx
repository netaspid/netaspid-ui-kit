import { createPattern } from './patterns/Pattern'
import { PortValueFieldView } from './patterns/views/PortValueField'

export type { PortValueFieldProps } from './patterns/views/PortValueField'

/** Baseline deviation / Maritime logistics. */
export const PortValueField = createPattern(PortValueFieldView)
