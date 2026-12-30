import { createPattern } from './patterns/Pattern'
import { SolarTransferView } from './patterns/views/SolarTransfer'

export type { SolarTransferProps } from './patterns/views/SolarTransfer'

/** Ownership transfer / Solar power. */
export const SolarTransfer = createPattern(SolarTransferView)
