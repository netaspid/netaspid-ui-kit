import { createPattern } from './patterns/Pattern'
import { DiskWearView } from './patterns/views/DiskWear'

export type { DiskWearProps } from './patterns/views/DiskWear'

/** Carrier wear and tear. */
export const DiskWear = createPattern(DiskWearView)
