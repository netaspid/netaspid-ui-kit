import { createPattern } from './patterns/Pattern'
import { DealCardView } from './patterns/views/DealCard'

export type { DealCardProps } from './patterns/views/DealCard'

/** Deal card. */
export const DealCard = createPattern(DealCardView)
