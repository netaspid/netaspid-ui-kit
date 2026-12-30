import { createPattern } from './patterns/Pattern'
import { WaterValueFieldView } from './patterns/views/WaterValueField'

export type { WaterValueFieldProps } from './patterns/views/WaterValueField'

/** Baseline deviation / Water supply. */
export const WaterValueField = createPattern(WaterValueFieldView)
