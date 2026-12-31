import { Button } from '../base/actions/Button'
import { Input } from '../base/fields/Input'
import { Radio } from '../base/fields/Radio'
import { useLocale } from '../locale/useLocale'
import type { CheckoutFlowProps } from './types'
import { useCheckout } from './useCheckout'

export function CheckoutFlow(props: CheckoutFlowProps) {
  const { locale, translate: t } = useLocale()
  const checkout = useCheckout(props, locale)
  const { cart, receipt, order, money, promo, busy } = checkout
  if (receipt)
    return (
      <section className="ns-panel" lang={locale}>
        <h2 role="status">{props.orderStatus ?? t('Order received')}</h2>
        {receipt.items.map((item) => (
          <div key={item.id}>
            {item.name} × {item.quantity}
          </div>
        ))}
        <strong>{money.format(receipt.total)}</strong>
        <Button onClick={checkout.reset}>{t('New order')}</Button>
      </section>
    )
  if (checkout.badData) return <span role="alert">{t('Invalid order data')}</span>
  if (!cart.items.length) return <span role="status">{t('Cart is empty')}</span>
  return (
    <section className="ns-panel" lang={locale} aria-busy={busy}>
      <h2>{t('Checkout')}</h2>
      <fieldset className="ns-stack" disabled={busy}>
        <legend>{t('Items')}</legend>
        {cart.items.map((item) => (
          <div className="ns-row" key={item.id}>
            <strong>{item.name}</strong> {money.format(item.price)}
            <Button
              variant="secondary"
              aria-label={t('Decrease {item}', { item: item.name })}
              disabled={item.quantity <= 1}
              onClick={() => checkout.setQuantity(item.id, item.quantity - 1)}
            >
              −
            </Button>
            <output>{item.quantity.toLocaleString(locale)}</output>
            <Button
              variant="secondary"
              aria-label={t('Increase {item}', { item: item.name })}
              disabled={item.available !== undefined && item.quantity >= item.available}
              onClick={() => checkout.setQuantity(item.id, item.quantity + 1)}
            >
              +
            </Button>
            <Button variant="ghost" onClick={() => checkout.setQuantity(item.id, 0)}>
              {t('Remove')} {item.name}
            </Button>
          </div>
        ))}
        {checkout.delivery.map((d) => (
          <Radio
            key={d.id}
            label={d.name + ' · ' + money.format(d.price)}
            checked={d.id === checkout.method?.id}
            onChange={() => checkout.selectDelivery(d.id)}
          />
        ))}
      </fieldset>
      {props.promotion &&
        (checkout.validCode ? (
          <Button disabled={busy} onClick={promo.removeCode}>
            {t('Remove code')} {cart.code}
          </Button>
        ) : (
          <form className="ns-row" onSubmit={promo.applyCode}>
            <Input
              disabled={busy}
              label={t('Promo code')}
              value={promo.draft}
              required
              error={promo.invalid ? t('Invalid code') : undefined}
              onChange={(e) => promo.editCode(e.target.value)}
            />
            <Button disabled={busy} type="submit">
              {t('Apply')}
            </Button>
          </form>
        ))}
      <div>
        {t('Subtotal')} {money.format(order.subtotal)}
      </div>
      <div>
        {t('Discount')} {money.format(order.discount)}
      </div>
      <div>
        {t('Delivery')} {money.format(order.shipping)}
      </div>
      <strong>
        {t('Total')} {money.format(order.total)}
      </strong>
      {checkout.failed && <span role="alert">{t('Order failed')}</span>}
      <div className="ns-row">
        <Button disabled={!checkout.canSubmit} loading={busy} onClick={checkout.submit}>
          {t(busy ? 'Submitting' : checkout.failed ? 'Retry' : 'Place order')}
        </Button>
        <Button variant="secondary" onClick={checkout.cancel}>
          {t('Cancel')}
        </Button>
      </div>
    </section>
  )
}
