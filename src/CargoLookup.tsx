import { createPattern } from './patterns/Pattern'
import { CargoLookupView } from './patterns/views/CargoLookup'

export type { CargoLookupProps } from './patterns/views/CargoLookup'

/** Item lookup / Transportation. */
export const CargoLookup = createPattern(CargoLookupView)
