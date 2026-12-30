import { createPattern } from './patterns/Pattern'
import { WaterChangesView } from './patterns/views/WaterChanges'

export type { WaterChangesProps } from './patterns/views/WaterChanges'

/** Change preview / Water supply. */
export const WaterChanges = createPattern(WaterChangesView)
