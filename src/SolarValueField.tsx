import { createPattern } from './patterns/Pattern'
import { SolarValueFieldView } from './patterns/views/SolarValueField'

export type { SolarValueFieldProps } from './patterns/views/SolarValueField'

/** Baseline deviation / Solar power. */
export const SolarValueField = createPattern(SolarValueFieldView)
