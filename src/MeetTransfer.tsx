import { createPattern } from './patterns/Pattern'
import { MeetTransferView } from './patterns/views/MeetTransfer'

export type { MeetTransferProps } from './patterns/views/MeetTransfer'

/** Ownership transfer / Negotiating. */
export const MeetTransfer = createPattern(MeetTransferView)
