import { createPattern } from './patterns/Pattern'
import { WaterToggleGroupView } from './patterns/views/WaterToggleGroup'

export type { WaterToggleGroupProps } from './patterns/views/WaterToggleGroup'

/** Channels / Water supply. */
export const WaterToggleGroup = createPattern(WaterToggleGroupView)
