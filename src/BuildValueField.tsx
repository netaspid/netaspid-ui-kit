import { createPattern } from './patterns/Pattern'
import { BuildValueFieldView } from './patterns/views/BuildValueField'

export type { BuildValueFieldProps } from './patterns/views/BuildValueField'

/** Baseline deviation / Assembling systems. */
export const BuildValueField = createPattern(BuildValueFieldView)
