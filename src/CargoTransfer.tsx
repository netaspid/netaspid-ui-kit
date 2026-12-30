import { createPattern } from './patterns/Pattern'
import { CargoTransferView } from './patterns/views/CargoTransfer'

export type { CargoTransferProps } from './patterns/views/CargoTransfer'

/** Ownership transfer / Transportation. */
export const CargoTransfer = createPattern(CargoTransferView)
