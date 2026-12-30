import { createPattern } from './patterns/Pattern'
import { ReadReceiptView } from './patterns/views/ReadReceipt'

export type { ReadReceiptProps } from './patterns/views/ReadReceipt'

/** Viewed by participants. */
export const ReadReceipt = createPattern(ReadReceiptView)
