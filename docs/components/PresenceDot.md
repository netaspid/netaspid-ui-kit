# PresenceDot

Pass a label and a status. The text communicates presence independently of the indicator color.

```tsx
import { PresenceDot } from 'netaspid-ui-kit'


export const example = <PresenceDot label="Project" status="away" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `status` | Required | `"offline" \| "online" \| "away"` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)
