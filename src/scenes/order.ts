import type { Cart, Order } from '../sections/order'
import type { OrderPricing } from './types'

export function summarizeOrder(
  cart: Cart,
  { currency, delivery = [], promotion }: OrderPricing,
  locale: string,
) {
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency })
  const factor = 10 ** (money.resolvedOptions().maximumFractionDigits ?? 2)
  const minor = (value: number) => Math.round(value * factor)
  const method = delivery.find((d) => d.id === cart.deliveryId)
  const validCode = Boolean(promotion?.code && promotion.code === cart.code)
  const sum = cart.items.reduce((s, item) => s + minor(item.price) * item.quantity, 0)
  const rebate = validCode && promotion ? Math.round((sum * promotion.percent) / 100) : 0
  const cost = minor(method?.price ?? 0)
  const order: Order = {
    ...cart,
    currency,
    code: validCode ? cart.code : undefined,
    subtotal: sum / factor,
    shipping: cost / factor,
    discount: rebate / factor,
    total: (sum + cost - rebate) / factor,
  }
  const badData =
    cart.items.some(
      (i) =>
        !(i.price >= 0) ||
        !Number.isSafeInteger(i.quantity) ||
        i.quantity < 1 ||
        (i.available !== undefined && i.quantity > i.available),
    ) ||
    new Set(cart.items.map((i) => i.id)).size !== cart.items.length ||
    delivery.some((d) => !Number.isFinite(d.price) || d.price < 0) ||
    new Set(delivery.map((d) => d.id)).size !== delivery.length ||
    !Number.isSafeInteger(sum + cost) ||
    (promotion && !(promotion.percent >= 0 && promotion.percent <= 100))
  return { method, validCode, order, badData, money }
}
