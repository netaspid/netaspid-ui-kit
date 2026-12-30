import { createPattern } from './patterns/Pattern'
import { AirToggleGroupView } from './patterns/views/AirToggleGroup'

export type { AirToggleGroupProps } from './patterns/views/AirToggleGroup'

/** Channels / Air quality. */
export const AirToggleGroup = createPattern(AirToggleGroupView)
