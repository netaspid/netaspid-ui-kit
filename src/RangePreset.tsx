import { createPattern } from './patterns/Pattern'
import { RangePresetView } from './patterns/views/RangePreset'

export type { RangePresetProps } from './patterns/views/RangePreset'

/** Ready intervals. */
export const RangePreset = createPattern(RangePresetView)
