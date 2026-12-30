import { createPattern } from './patterns/Pattern'
import { AirValueFieldView } from './patterns/views/AirValueField'

export type { AirValueFieldProps } from './patterns/views/AirValueField'

/** Baseline deviation / Air quality. */
export const AirValueField = createPattern(AirValueFieldView)
