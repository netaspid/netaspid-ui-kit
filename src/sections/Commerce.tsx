import { Button } from '../base/actions/Button'
import { Checkbox } from '../base/fields/Checkbox'
import { Input } from '../base/fields/Input'
import { NumberInput } from '../base/fields/NumberInput'
import { useLocale } from '../locale/useLocale'
import { cartTotal, itemCount, setItemQuantity } from './order'
import type {
  LeadFormProps,
  MiniCartProps,
  OrderSummaryProps,
  ProductCardProps,
  ProductPriceProps,
  PromoCodeProps,
} from './types'
import { useLeadForm, usePromoCode } from './useCommerce'

export function ProductPrice({ price, currency }: ProductPriceProps) {
  const { locale } = useLocale()
  return <strong>{new Intl.NumberFormat(locale, { style: 'currency', currency }).format(price)}</strong>
}

export function ProductCard({ product, currency, onAdd }: ProductCardProps) {
  const { translate: t } = useLocale()
  return (
    <article className="ns-panel">
      {product.image && <img src={product.image} alt="" style={{ maxWidth: '100%' }} />}
      <h3>{product.name}</h3>
      {product.description}
      <ProductPrice currency={currency} price={product.price} />
      {onAdd && (
        <Button disabled={product.available === 0} onClick={() => onAdd(product)}>
          {t('Add')} {product.name}
        </Button>
      )}
    </article>
  )
}

export function OrderSummary({ items, currency, onChange }: OrderSummaryProps) {
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      {!items.length && t('Cart is empty')}
      {items.map((item) => (
        <div key={item.id} className="ns-row">
          {onChange ? (
            <NumberInput
              label={item.name}
              min={0}
              max={item.available}
              value={item.quantity}
              onChange={(quantity) => onChange(setItemQuantity(items, item.id, quantity))}
            />
          ) : (
            <span>
              {item.name} × {item.quantity}
            </span>
          )}
          <ProductPrice currency={currency} price={item.price * item.quantity} />
        </div>
      ))}
      <div>
        {t('Total')} <ProductPrice currency={currency} price={cartTotal(items)} />
      </div>
    </section>
  )
}

export function PromoCode(props: PromoCodeProps) {
  const { promotion } = props
  const { code, draft, error, remove, apply, edit } = usePromoCode(props)
  const { translate: t, locale } = useLocale()
  return code && code === promotion.code ? (
    <div className="ns-row">
      {code} · {new Intl.NumberFormat(locale, { style: 'percent' }).format(promotion.percent / 100)}
      <Button onClick={remove}>{t('Remove code')}</Button>
    </div>
  ) : (
    <form className="ns-row" onSubmit={apply}>
      <Input
        label={t('Promo code')}
        required
        value={draft}
        error={error ? t('Invalid code') : undefined}
        onChange={edit}
      />
      <Button type="submit">{t('Apply')}</Button>
    </form>
  )
}

export function LeadForm(props: LeadFormProps) {
  const { label } = props
  const { email, set, consent, agree, status, cancel, busy, send } = useLeadForm(props)
  const { translate: t } = useLocale()
  if (status === 'success') return <span role="status">{t('Sent')}</span>
  return (
    <form className="ns-panel" onSubmit={send}>
      <Input
        label={t('Email')}
        name="email"
        autoComplete="email"
        type="email"
        required
        disabled={busy}
        value={email}
        onChange={(event) => set(event.target.value)}
      />
      <Checkbox
        label={t('I agree to be contacted')}
        required
        disabled={busy}
        checked={consent}
        onChange={() => agree(!consent)}
      />
      <Button type="submit" disabled={!consent} loading={busy}>
        {status === 'error' ? t('Retry') : label}
      </Button>
      {busy && <Button onClick={cancel}>{t('Cancel')}</Button>}
      {status === 'error' && <span role="alert">{t('Submission failed')}</span>}
    </form>
  )
}

export function MiniCart({ items, currency, onChange, onCheckout }: MiniCartProps) {
  const { translate: t, locale } = useLocale()
  const count = itemCount(items)
  return (
    <details className="ns-panel">
      <summary>
        {t('Cart')} ({count.toLocaleString(locale)})
      </summary>
      <OrderSummary items={items} currency={currency} onChange={onChange} />
      {onCheckout && (
        <Button disabled={!count} onClick={() => onCheckout(items)}>
          {t('Checkout')}
        </Button>
      )}
    </details>
  )
}
