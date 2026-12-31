# PricingCard

Use the ProductCard component. Pass currency, product, onAdd as shown below. The package exports PricingCardProps for the full input and callback types.

```tsx
import { PricingCard } from 'netaspid-ui-kit'


export const example = <PricingCard currency="USD" product={{id:"p",name:"Paper",price:10}} onAdd={console.log} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `product` | Required | `Product` |
| `currency` | Required | `string` |
| `onAdd` | Optional | `((product: Product) => void)` |

Removed from this component in 1.0 — `onAction`, `onNavigate`.

[Migration guide](../migration.md)
