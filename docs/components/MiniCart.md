# MiniCart

Pass items and currency. Use onChange for editable quantities and onCheckout to submit the current cart. The summary opens with a pointer or keyboard.

```tsx
import { MiniCart } from 'netaspid-ui-kit'


export const example = <MiniCart currency="USD" items={[{id:"p",name:"Paper",price:12,quantity:2}]} onCheckout={data => console.log(data)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `items` | Required | `readonly LineItem[]` |
| `currency` | Required | `string` |
| `onChange` | Optional | `((items: LineItem[]) => void)` |
| `onCheckout` | Optional | `((items: readonly LineItem[]) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
