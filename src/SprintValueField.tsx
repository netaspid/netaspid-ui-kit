import { createPattern } from './patterns/Pattern'
import { SprintValueFieldView } from './patterns/views/SprintValueField'

export type { SprintValueFieldProps } from './patterns/views/SprintValueField'

/** Baseline deviation / Team resources. */
export const SprintValueField = createPattern(SprintValueFieldView)
