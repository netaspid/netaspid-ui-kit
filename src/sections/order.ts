export interface LineItem {
  id: string
  name: string
  price: number
  quantity: number
  available?: number
}

export interface Delivery {
  id: string
  name: string
  price: number
}

export interface Cart {
  items: readonly LineItem[]
  deliveryId?: string
  code?: string
}

export interface Order extends Cart {
  currency: string
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export function cartTotal(items: readonly LineItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export function itemCount(items: readonly LineItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

export function setItemQuantity(items: readonly LineItem[], id: string, quantity: number) {
  return quantity === 0
    ? items.filter((item) => item.id !== id)
    : items.map((item) => (item.id === id ? { ...item, quantity } : item))
}
