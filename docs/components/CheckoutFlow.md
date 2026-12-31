# CheckoutFlow

Use real line items and delivery prices in currency units. items initializes the cart. Use value for controlled mode. Replace the order command with onOrder. Resolve on acceptance and reject on failure. Abort the request when its signal fires.

```tsx
import { CheckoutFlow } from 'netaspid-ui-kit'

declare function submit(order: object, signal: AbortSignal): Promise<void>
export const example = <CheckoutFlow currency="USD" items={[{ id: "c1", name: "Cable", price: 18, quantity: 2 }]} onOrder={async (order, signal) => { await submit(order, signal) }} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `items` | Optional | `readonly LineItem[]` |
| `currency` | Required | `string` |
| `delivery` | Optional | `readonly Delivery[]` |
| `promotion` | Optional | `{ code: string; percent: number; }` |
| `onOrder` | Optional | `((order: Order, signal: AbortSignal) => Promise<void>)` |
| `onCancel` | Optional | `(() => void)` |
| `orderStatus` | Optional | `string` |
| `value` | Optional | `Cart` |
| `defaultValue` | Optional | `Cart` |
| `onChange` | Optional | `((next: Cart) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
