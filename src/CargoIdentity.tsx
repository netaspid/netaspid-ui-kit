import { createPattern } from './patterns/Pattern'
import { CargoIdentityView } from './patterns/views/CargoIdentity'

export type { CargoIdentityProps } from './patterns/views/CargoIdentity'

/** Item details / Transportation. */
export const CargoIdentity = createPattern(CargoIdentityView)
