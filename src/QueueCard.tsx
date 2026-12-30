import { createPattern } from './patterns/Pattern'
import { QueueCardView } from './patterns/views/QueueCard'

export type { QueueCardProps } from './patterns/views/QueueCard'

/** Line card. */
export const QueueCard = createPattern(QueueCardView)
