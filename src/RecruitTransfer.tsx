import { createPattern } from './patterns/Pattern'
import { RecruitTransferView } from './patterns/views/RecruitTransfer'

export type { RecruitTransferProps } from './patterns/views/RecruitTransfer'

/** Ownership transfer / Staff selection. */
export const RecruitTransfer = createPattern(RecruitTransferView)
