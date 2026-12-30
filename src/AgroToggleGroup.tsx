import { createPattern } from './patterns/Pattern'
import { AgroToggleGroupView } from './patterns/views/AgroToggleGroup'

export type { AgroToggleGroupProps } from './patterns/views/AgroToggleGroup'

/** Channels / Greenhouses. */
export const AgroToggleGroup = createPattern(AgroToggleGroupView)
