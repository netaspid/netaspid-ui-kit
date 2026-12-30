import { createPattern } from './patterns/Pattern'
import { BudgetBookingView } from './patterns/views/BudgetBooking'

export type { BudgetBookingProps } from './patterns/views/BudgetBooking'

/** Scheduled action / Budget planning. */
export const BudgetBooking = createPattern(BudgetBookingView)
