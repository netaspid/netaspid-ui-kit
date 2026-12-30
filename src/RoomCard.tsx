import { createPattern } from './patterns/Pattern'
import { RoomCardView } from './patterns/views/RoomCard'

export type { RoomCardProps } from './patterns/views/RoomCard'

/** Room card. */
export const RoomCard = createPattern(RoomCardView)
