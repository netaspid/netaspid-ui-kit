import { createPattern } from './patterns/Pattern'
import { WinLossView } from './patterns/views/WinLoss'

export type { WinLossProps } from './patterns/views/WinLoss'

/** Victories and defeats. */
export const WinLoss = createPattern(WinLossView)
