# Progress

A label and a value relative to `max` (100 by default). The displayed percentage ranges from 0 to 100.

```tsx
import { Progress } from 'netaspid-ui-kit'

export const example = <Progress label="Loading" value={3} max={4} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `value` | Required | `number` |
| `max` | Optional | `number` |

[Migration guide](../migration.md)
