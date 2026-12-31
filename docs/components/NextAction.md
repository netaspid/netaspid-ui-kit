# NextAction

Use the CalendarDay component. Pass label as shown below. The package exports NextActionProps for the full input and callback types.

```tsx
import { NextAction } from 'netaspid-ui-kit'


export const example = <NextAction label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `string` |
| `defaultValue` | Optional | `string` |
| `onChange` | Optional | `((next: string) => void)` |
| `label` | Required | `string` |
| `disabled` | Optional | `boolean` |
| `min` | Optional | `string` |
| `max` | Optional | `string` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
