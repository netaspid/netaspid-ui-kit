import { createPattern } from './patterns/Pattern'
import { SegmentedControlView } from './patterns/views/SegmentedControl'

export type { SegmentedControlProps } from './patterns/views/SegmentedControl'

/** Segments of selection. */
export const SegmentedControl = createPattern(SegmentedControlView)
