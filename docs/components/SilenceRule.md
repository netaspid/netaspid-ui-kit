# SilenceRule

Use the Interval component. Pass label as shown below. The package exports SilenceRuleProps for the full input and callback types.

```tsx
import { SilenceRule } from 'netaspid-ui-kit'


export const example = <SilenceRule label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `step` | Optional | `number` |
| `name` | Optional | `string` |
| `max` | Optional | `number` |
| `min` | Optional | `number` |
| `disabled` | Optional | `boolean` |
| `unit` | Optional | `string` |
| `value` | Optional | `Bounds` |
| `defaultValue` | Optional | `Bounds` |
| `onChange` | Optional | `((next: Bounds) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
