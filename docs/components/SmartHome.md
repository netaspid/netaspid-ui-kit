# SmartHome

Pass defaultValue as shown below. The package exports SmartHomeProps for the full input and callback types.

```tsx
import { SmartHome } from 'netaspid-ui-kit'


export const example = <SmartHome defaultValue={[{id:"a",name:"North",temperature:21,light:false,blinds:50}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Room[]` |
| `defaultValue` | Optional | `readonly Room[]` |
| `onChange` | Optional | `((next: readonly Room[]) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
