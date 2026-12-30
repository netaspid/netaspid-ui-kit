import { createPattern } from './patterns/Pattern'
import { CalendarAgendaView } from './patterns/views/CalendarAgenda'

export type { CalendarAgendaProps } from './patterns/views/CalendarAgenda'

/** Schedule. */
export const CalendarAgenda = createPattern(CalendarAgendaView)
