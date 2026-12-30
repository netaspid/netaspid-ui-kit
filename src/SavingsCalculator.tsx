import { createPattern } from './patterns/Pattern'
import { SavingsCalculatorView } from './patterns/views/SavingsCalculator'

export type { SavingsCalculatorProps } from './patterns/views/SavingsCalculator'

/** Calculation of savings. */
export const SavingsCalculator = createPattern(SavingsCalculatorView)
