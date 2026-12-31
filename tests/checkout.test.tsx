import { summarizeOrder } from '../src/scenes/order'
import { expect, vi, test, afterEach } from 'vitest'
import { cleanup, render, screen, fireEvent, act } from '@testing-library/react'
import { CheckoutFlow } from '../src/scenes/CheckoutFlow'

afterEach(cleanup)
const items = [{ id: 'p', name: 'Paper', quantity: 1, price: 20 }]
test('views/CheckoutFlow', async () => {
  let finish = () => {}
  const order = vi
    .fn()
    .mockRejectedValueOnce(new Error())
    .mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve
        }),
    )
  const cancel = vi.fn()
  render(
    <CheckoutFlow
      currency="USD"
      items={items}
      promotion={{ code: 'WIN', percent: 25 }}
      delivery={[
        { name: 'Store', price: 0, id: 'store' },
        { name: 'Courier', price: 4.5, id: 'home' },
      ]}
      onOrder={order}
      onCancel={cancel}
    />,
  )
  fireEvent.click(screen.getByLabelText('Increase Paper'))
  fireEvent.click(screen.getByLabelText(/Courier/))
  fireEvent.change(screen.getByLabelText('Promo code'), { target: { value: 'lost' } })
  fireEvent.click(screen.getByText('Apply'))
  expect(screen.getByRole('alert').textContent).toBe('Invalid code')
  fireEvent.change(screen.getByLabelText('Promo code'), { target: { value: 'WIN' } })
  fireEvent.click(screen.getByText('Apply'))
  fireEvent.click(screen.getByText('Place order'))
  await screen.findByText('Order failed')
  expect(order.mock.calls[0][0]).toMatchObject({ subtotal: 40, discount: 10, shipping: 4.5, total: 34.5 })
  fireEvent.click(screen.getByText('Retry'))
  fireEvent.click(screen.getByText('Submitting'))
  expect(order).toHaveBeenCalledTimes(2)
  fireEvent.click(screen.getByText('Cancel'))
  expect(cancel).toHaveBeenCalledTimes(1)
  expect(order.mock.calls[1][1].aborted).toBe(true)
  await act(async () => finish())
  expect(screen.queryByText('Order received')).toBeNull()
  fireEvent.click(screen.getByText('Place order'))
  await act(async () => finish())
  expect(screen.getByText('Order received')).toBeTruthy()
  fireEvent.click(screen.getByText('New order'))
  expect(screen.getByText('Place order')).toBeTruthy()
  expect(screen.queryByRole('alert')).toBeNull()
  expect(cancel).toHaveBeenCalledTimes(1)
})

test('Order totals round in currency units and reject invalid quantities', () => {
  const cart = { items: [{ ...items[0], price: 0.1, quantity: 3 }], code: 'A', deliveryId: 'ship' }
  const pricing = {
    currency: 'USD',
    promotion: { code: 'A', percent: 10 },
    delivery: [{ id: 'ship', name: 'Courier', price: 0.15 }],
  }
  const result = summarizeOrder(cart, pricing, 'en')
  expect(result.order).toMatchObject({ subtotal: 0.3, shipping: 0.15, discount: 0.03, total: 0.42 })
  expect(summarizeOrder({ ...cart, items: [{ ...items[0], quantity: 0 }] }, pricing, 'en').badData).toBe(true)
  expect(summarizeOrder({ items: [items[0], items[0]] }, pricing, 'en').badData).toBe(true)
})
