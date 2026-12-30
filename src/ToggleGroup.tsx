import { createPattern } from './patterns/Pattern'
import { ToggleGroupView } from './patterns/views/ToggleGroup'

export type { ToggleGroupProps } from './patterns/views/ToggleGroup'

/** Group of flags. */
export const ToggleGroup = createPattern(ToggleGroupView)
