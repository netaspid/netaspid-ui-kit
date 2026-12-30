import { createPattern } from './patterns/Pattern'
import { TowerValueFieldView } from './patterns/views/TowerValueField'

export type { TowerValueFieldProps } from './patterns/views/TowerValueField'

/** Baseline deviation / Telecom. */
export const TowerValueField = createPattern(TowerValueFieldView)
