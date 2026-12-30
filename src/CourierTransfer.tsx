import { createPattern } from './patterns/Pattern'
import { CourierTransferView } from './patterns/views/CourierTransfer'

export type { CourierTransferProps } from './patterns/views/CourierTransfer'

/** Ownership transfer / Courier delivery. */
export const CourierTransfer = createPattern(CourierTransferView)
