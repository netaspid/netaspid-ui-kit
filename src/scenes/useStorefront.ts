import { useState } from 'react'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { LineItem } from '../sections/order'
import type { Product } from '../sections/types'
import type { StorefrontProps } from './types'

export function useStorefront(props: StorefrontProps) {
  const [cart, update] = useValue<readonly LineItem[]>(props, [])
  const [query, filter] = useState('')
  function add(product: Product) {
    const item = cart.find((row) => row.id === product.id)
    if (!item) update([...cart, { ...product, quantity: 1 }])
    else if (product.available === undefined || item.quantity < product.available)
      update(cart.map((row) => (row === item ? { ...row, quantity: row.quantity + 1 } : row)))
  }

  const { locale } = useLocale()
  const visible = props.products.filter((p) =>
    p.name.toLocaleLowerCase(locale).includes(query.toLocaleLowerCase(locale)),
  )
  return { visible, cart, update, query, filter, add }
}
