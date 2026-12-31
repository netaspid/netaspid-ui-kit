# Replication

Supply a label and replication progress. Use value for the running state. onChange reports the requested state.

```tsx
import { Replication } from 'netaspid-ui-kit'


export const example = <Replication label="Project" progress={50} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |
| `label` | Required | `string` |
| `progress` | Required | `number` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
