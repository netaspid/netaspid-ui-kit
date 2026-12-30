import { createPattern } from './patterns/Pattern'
import { MuseumTransferView } from './patterns/views/MuseumTransfer'

export type { MuseumTransferProps } from './patterns/views/MuseumTransfer'

/** Ownership transfer / Museum funds. */
export const MuseumTransfer = createPattern(MuseumTransferView)
