import { createPattern } from './patterns/Pattern'
import { AgroSelectionTotalView } from './patterns/views/AgroSelectionTotal'

export type { AgroSelectionTotalProps } from './patterns/views/AgroSelectionTotal'

/** Selection total / Greenhouses. */
export const AgroSelectionTotal = createPattern(AgroSelectionTotalView)
