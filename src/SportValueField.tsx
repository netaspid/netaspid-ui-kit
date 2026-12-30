import { createPattern } from './patterns/Pattern'
import { SportValueFieldView } from './patterns/views/SportValueField'

export type { SportValueFieldProps } from './patterns/views/SportValueField'

/** Baseline deviation / Sports clubs. */
export const SportValueField = createPattern(SportValueFieldView)
