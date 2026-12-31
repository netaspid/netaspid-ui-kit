# ProgressRing

Supply a nonnegative value and a positive max. The default maximum is 100. The ring displays an accessible percentage.

```tsx
import { ProgressRing } from 'netaspid-ui-kit'


export const example = <ProgressRing label="Project" value={25} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `value` | Required | `number` |
| `max` | Optional | `number` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)
