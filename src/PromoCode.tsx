import { createPattern } from './patterns/Pattern'
import { PromoCodeView } from './patterns/views/PromoCode'

export type { PromoCodeProps } from './patterns/views/PromoCode'

/** Promo code. */
export const PromoCode = createPattern(PromoCodeView)
