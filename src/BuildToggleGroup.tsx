import { createPattern } from './patterns/Pattern'
import { BuildToggleGroupView } from './patterns/views/BuildToggleGroup'

export type { BuildToggleGroupProps } from './patterns/views/BuildToggleGroup'

/** Channels / Assembling systems. */
export const BuildToggleGroup = createPattern(BuildToggleGroupView)
