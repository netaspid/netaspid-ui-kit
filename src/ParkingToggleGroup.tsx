import { createPattern } from './patterns/Pattern'
import { ParkingToggleGroupView } from './patterns/views/ParkingToggleGroup'

export type { ParkingToggleGroupProps } from './patterns/views/ParkingToggleGroup'

/** Channels / Parking. */
export const ParkingToggleGroup = createPattern(ParkingToggleGroupView)
