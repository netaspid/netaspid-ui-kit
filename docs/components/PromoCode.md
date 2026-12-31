# PromoCode

Pass promotion as shown below. The package exports PromoCodeProps for the full input and callback types.

```tsx
import { PromoCode } from 'netaspid-ui-kit'


export const example = <PromoCode promotion={{code:"SAVE",percent:10}} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `promotion` | Required | `{ code: string; percent: number; }` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
