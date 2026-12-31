# Badge

A count beside the content. Positive counts appear up to `max`, which defaults to 99. Larger values display a plus sign.

```tsx
import { Badge } from 'netaspid-ui-kit'

export const example = <Badge count={12} max={9}>Communications</Badge>
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `children` | Required | `ReactNode` |
| `count` | Required | `number` |
| `max` | Optional | `number` |

[Migration guide](../migration.md)
