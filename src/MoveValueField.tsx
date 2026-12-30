import { createPattern } from './patterns/Pattern'
import { MoveValueFieldView } from './patterns/views/MoveValueField'

export type { MoveValueFieldProps } from './patterns/views/MoveValueField'

/** Baseline deviation / Relocations. */
export const MoveValueField = createPattern(MoveValueFieldView)
