import { createPattern } from './patterns/Pattern'
import { SolarToggleGroupView } from './patterns/views/SolarToggleGroup'

export type { SolarToggleGroupProps } from './patterns/views/SolarToggleGroup'

/** Channels / Solar power. */
export const SolarToggleGroup = createPattern(SolarToggleGroupView)
