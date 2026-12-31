# ServiceBoard

Pass stages, defaultValue as shown below. The package exports ServiceBoardProps for the full input and callback types.

```tsx
import { ServiceBoard } from 'netaspid-ui-kit'


export const example = <ServiceBoard stages={["Open","Closed"]} defaultValue={[{id:"a",name:"Order",stage:"Open"}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Task[]` |
| `defaultValue` | Optional | `readonly Task[]` |
| `onChange` | Optional | `((next: readonly Task[]) => void)` |
| `stages` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
