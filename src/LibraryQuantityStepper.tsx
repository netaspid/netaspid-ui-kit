import { createPattern } from './patterns/Pattern'
import { LibraryQuantityStepperView } from './patterns/views/LibraryQuantityStepper'

export type { LibraryQuantityStepperProps } from './patterns/views/LibraryQuantityStepper'

/** Package size / Library. */
export const LibraryQuantityStepper = createPattern(LibraryQuantityStepperView)
