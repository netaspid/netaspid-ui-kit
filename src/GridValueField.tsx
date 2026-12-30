import { createPattern } from './patterns/Pattern'
import { GridValueFieldView } from './patterns/views/GridValueField'

export type { GridValueFieldProps } from './patterns/views/GridValueField'

/** Baseline deviation / The power grid. */
export const GridValueField = createPattern(GridValueFieldView)
