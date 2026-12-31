# AlertConsole

Pass defaultValue as shown below. The package exports AlertConsoleProps for the full input and callback types.

```tsx
import { AlertConsole } from 'netaspid-ui-kit'


export const example = <AlertConsole defaultValue={[{id:"i",name:"Network",closed:false,acknowledged:false}]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Incident[]` |
| `defaultValue` | Optional | `readonly Incident[]` |
| `onChange` | Optional | `((next: readonly Incident[]) => void)` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
