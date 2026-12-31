# ProductPrice

Pass price, currency as shown below. The package exports ProductPriceProps for the full input and callback types.

```tsx
import { ProductPrice } from 'netaspid-ui-kit'


export const example = <ProductPrice price={25} currency="USD" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `price` | Required | `number` |
| `currency` | Required | `string` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
