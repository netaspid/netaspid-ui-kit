import { createPattern } from './patterns/Pattern'
import { PitchValueFieldView } from './patterns/views/PitchValueField'

export type { PitchValueFieldProps } from './patterns/views/PitchValueField'

/** Baseline deviation / Advertising agency. */
export const PitchValueField = createPattern(PitchValueFieldView)
