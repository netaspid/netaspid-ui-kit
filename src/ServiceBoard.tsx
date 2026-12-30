import { createPattern } from './patterns/Pattern'
import { ServiceBoardView } from './patterns/views/ServiceBoard'

export type { ServiceBoardProps } from './patterns/views/ServiceBoard'

/** Address board. */
export const ServiceBoard = createPattern(ServiceBoardView)
