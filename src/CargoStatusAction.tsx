import { createPattern } from './patterns/Pattern'
import { CargoStatusActionView } from './patterns/views/CargoStatusAction'

export type { CargoStatusActionProps } from './patterns/views/CargoStatusAction'

/** Status action / Transportation. */
export const CargoStatusAction = createPattern(CargoStatusActionView)
