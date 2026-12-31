# Storefront

Pass currency, products as shown below. The package exports StorefrontProps for the full input and callback types.

```tsx
import { Storefront } from 'netaspid-ui-kit'


export const example = <Storefront currency="USD" products={[{id:"p",name:"Paper",price:10}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly LineItem[]` |
| `defaultValue` | Optional | `readonly LineItem[]` |
| `onChange` | Optional | `((next: readonly LineItem[]) => void)` |
| `products` | Required | `readonly Product[]` |
| `currency` | Required | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`, `onExport`.

[Migration guide](../migration.md)
