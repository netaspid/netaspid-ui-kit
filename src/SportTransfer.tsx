import { createPattern } from './patterns/Pattern'
import { SportTransferView } from './patterns/views/SportTransfer'

export type { SportTransferProps } from './patterns/views/SportTransfer'

/** Ownership transfer / Sports clubs. */
export const SportTransfer = createPattern(SportTransferView)
