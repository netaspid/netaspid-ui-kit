import { createPattern } from './patterns/Pattern'
import { InvoiceStatusView } from './patterns/views/InvoiceStatus'

export type { InvoiceStatusProps } from './patterns/views/InvoiceStatus'

/** Status of account. */
export const InvoiceStatus = createPattern(InvoiceStatusView)
