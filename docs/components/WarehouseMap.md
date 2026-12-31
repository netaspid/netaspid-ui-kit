# WarehouseMap

Pass defaultValue as shown below. The package exports WarehouseMapProps for the full input and callback types.

```tsx
import { WarehouseMap } from 'netaspid-ui-kit'


export const example = <WarehouseMap defaultValue={[{id:"a",name:"North",quantity:2}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly { id: string; name: string; quantity: number; }[]` |
| `defaultValue` | Optional | `readonly { id: string; name: string; quantity: number; }[]` |
| `onChange` | Optional | `((next: readonly { id: string; name: string; quantity: number; }[]) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
