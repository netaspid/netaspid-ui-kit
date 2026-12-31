# NotificationDot

Pass the number of pending notifications. Zero is displayed as a real count.

```tsx
import { NotificationDot } from 'netaspid-ui-kit'


export const example = <NotificationDot label="Project" count={12} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `count` | Required | `number` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)
