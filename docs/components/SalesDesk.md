# SalesDesk

Pass stages, defaultValue as shown below. The package exports SalesDeskProps for the full input and callback types.

```tsx
import { SalesDesk } from 'netaspid-ui-kit'


export const example = <SalesDesk stages={["Draft","Sent"]} defaultValue={[{id:"d",name:"Design",contact:"Client",amount:10,stage:"Draft",next:"Call",events:[]}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Deal[]` |
| `defaultValue` | Optional | `readonly Deal[]` |
| `onChange` | Optional | `((next: readonly Deal[]) => void)` |
| `stages` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
