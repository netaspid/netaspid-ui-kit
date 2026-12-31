# OrderSummary

Pass currency, items as shown below. The package exports OrderSummaryProps for the full input and callback types.

```tsx
import { OrderSummary } from 'netaspid-ui-kit'


export const example = <OrderSummary currency="USD" items={[{id:"p",name:"Paper",price:12,quantity:2}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `items` | Required | `readonly LineItem[]` |
| `currency` | Required | `string` |
| `onChange` | Optional | `((items: LineItem[]) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
