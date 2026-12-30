import { PatternHost } from '../Pattern'
import type { StateProps, PromotionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Promo code. Pass a promotion to check a submitted code. */
export type PromoCodeProps = StateProps<{ promo: boolean; bad: boolean }> & PromotionProps

const definition = {
  name: 'PromoCode',
  group: 'shop',
  title: 'Promo code',
}

export function PromoCodeView(props: PromoCodeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
