# ProductCard

Pass currency, product, onAdd as shown below. The package exports ProductCardProps for the full input and callback types.

```tsx
import { ProductCard } from 'netaspid-ui-kit'


export const example = <ProductCard currency="USD" product={{id:"p",name:"Paper",price:10}} onAdd={console.log} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `product` | Required | `Product` |
| `currency` | Required | `string` |
| `onAdd` | Optional | `((product: Product) => void)` |

Removed from this component in 1.0 — `onAction`, `onNavigate`.

[Migration guide](../migration.md)
