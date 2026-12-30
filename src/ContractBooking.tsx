import { createPattern } from './patterns/Pattern'
import { ContractBookingView } from './patterns/views/ContractBooking'

export type { ContractBookingProps } from './patterns/views/ContractBooking'

/** Scheduled action / Contracts. */
export const ContractBooking = createPattern(ContractBookingView)
