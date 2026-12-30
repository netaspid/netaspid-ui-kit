import { createPattern } from './patterns/Pattern'
import { CargoSignalView } from './patterns/views/CargoSignal'

export type { CargoSignalProps } from './patterns/views/CargoSignal'

/** Analytics dashboard / Transportation. */
export const CargoSignal = createPattern(CargoSignalView)
