import { createPattern } from './patterns/Pattern'
import { DeliveryChoiceView } from './patterns/views/DeliveryChoice'

export type { DeliveryChoiceProps } from './patterns/views/DeliveryChoice'

/** Method of obtaining. */
export const DeliveryChoice = createPattern(DeliveryChoiceView)
