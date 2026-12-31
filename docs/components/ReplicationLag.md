# ReplicationLag

Backlog of the copy. Use Meter with the parameters below. Supply application data and handle the typed callback shown by ReplicationLagProps.

```tsx
import { ReplicationLag } from 'netaspid-ui-kit'


export const example = <ReplicationLag label="Project" value={25} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `value` | Required | `number` |
| `max` | Optional | `number` |
| `unit` | Optional | `string` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)
