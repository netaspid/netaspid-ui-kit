import { createPattern } from './patterns/Pattern'
import { CargoOwnerView } from './patterns/views/CargoOwner'

export type { CargoOwnerProps } from './patterns/views/CargoOwner'

/** Assignee selection / Transportation. */
export const CargoOwner = createPattern(CargoOwnerView)
