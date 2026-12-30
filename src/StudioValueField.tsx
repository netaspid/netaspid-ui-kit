import { createPattern } from './patterns/Pattern'
import { StudioValueFieldView } from './patterns/views/StudioValueField'

export type { StudioValueFieldProps } from './patterns/views/StudioValueField'

/** Baseline deviation / Photo studios. */
export const StudioValueField = createPattern(StudioValueFieldView)
