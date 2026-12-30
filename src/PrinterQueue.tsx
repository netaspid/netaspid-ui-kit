import { createPattern } from './patterns/Pattern'
import { PrinterQueueView } from './patterns/views/PrinterQueue'

export type { PrinterQueueProps } from './patterns/views/PrinterQueue'

/** Printing assignments. */
export const PrinterQueue = createPattern(PrinterQueueView)
