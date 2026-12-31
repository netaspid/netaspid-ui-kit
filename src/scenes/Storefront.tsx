import { Input } from '../base/fields/Input'
import { useLocale } from '../locale/useLocale'
import { OrderSummary, ProductCard } from '../sections/Commerce'
import type { StorefrontProps } from './types'
import { useStorefront } from './useStorefront'

export function Storefront(props: StorefrontProps) {
  const { currency } = props
  const { visible, cart, update, query, filter, add } = useStorefront(props)
  const { translate: t } = useLocale()
  return (
    <section className="ns-panel">
      <Input
        label={t('Search')}
        type="search"
        value={query}
        onChange={(event) => filter(event.target.value)}
      />
      <div className="ns-grid">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} currency={currency} onAdd={add} />
        ))}
      </div>
      <OrderSummary currency={currency} items={cart} onChange={update} />
    </section>
  )
}
