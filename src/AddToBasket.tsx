import { createPattern } from './patterns/Pattern'
import { AddToBasketView } from './patterns/views/AddToBasket'

export type { AddToBasketProps } from './patterns/views/AddToBasket'

/** Addition to the basket. */
export const AddToBasket = createPattern(AddToBasketView)
