import { createPattern } from './patterns/Pattern'
import { MunicipalTransferView } from './patterns/views/MunicipalTransfer'

export type { MunicipalTransferProps } from './patterns/views/MunicipalTransfer'

/** Ownership transfer / Urban services. */
export const MunicipalTransfer = createPattern(MunicipalTransferView)
