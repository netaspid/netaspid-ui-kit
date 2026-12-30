import { createPattern } from './patterns/Pattern'
import { ReceiptFieldView } from './patterns/views/ReceiptField'

export type { ReceiptFieldProps } from './patterns/views/ReceiptField'

/** The amount of the check. */
export const ReceiptField = createPattern(ReceiptFieldView)
