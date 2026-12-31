import { useState } from 'react'
import { useRequest } from '../hooks/useRequest'
import { useValue } from '../hooks/useValue'
import type { Cart, Order } from '../sections/order'
import { setItemQuantity } from '../sections/order'
import { summarizeOrder } from './order'
import type { CheckoutFlowProps } from './types'

export function useCheckout(props: CheckoutFlowProps, locale: string) {
  const { items = [], delivery = [], promotion, onOrder, onCancel } = props
  const [cart, update, resetCart] = useValue<Cart>(props, { items, deliveryId: delivery[0]?.id })
  const [draft, setDraft] = useState('')
  const [invalid, setInvalid] = useState(false)
  const [submitted, setSubmitted] = useState<Order>()
  const request = useRequest(onOrder)
  const summary = summarizeOrder(cart, props, locale)
  const busy = request.status === 'pending'
  const canSubmit =
    !!onOrder && !summary.badData && cart.items.length > 0 && (!delivery.length || !!summary.method)
  function editCode(text: string) {
    setDraft(text)
    setInvalid(false)
  }
  function applyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy || !promotion) return
    if (!promotion.code || draft.trim() !== promotion.code) {
      setInvalid(true)
      return
    }
    update({ ...cart, code: promotion.code })
  }
  function removeCode() {
    editCode('')
    update({ ...cart, code: undefined })
  }
  function reset() {
    request.cancel()
    resetCart()
    setSubmitted(undefined)
    editCode('')
  }
  function setQuantity(id: string, quantity: number) {
    const items = setItemQuantity(cart.items, id, quantity)
    update({ ...cart, items })
  }
  function submit() {
    if (!canSubmit || busy) return
    setSubmitted(summary.order)
    void request.submit(summary.order)
  }
  return {
    ...summary,
    cart,
    delivery,
    busy,
    canSubmit,
    submit,
    reset,
    setQuantity,
    failed: request.status === 'error',
    receipt: request.status === 'success' ? submitted : undefined,
    selectDelivery: (deliveryId: string) => update({ ...cart, deliveryId }),
    cancel: () => {
      reset()
      onCancel?.()
    },
    promo: { draft, invalid, editCode, applyCode, removeCode },
  }
}
