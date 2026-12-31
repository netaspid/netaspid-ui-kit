# RangePicker

Initial dates use `YYYY-MM-DD`. `onChange(start, end)` reports both values as either field changes.

```tsx
import { RangePicker } from 'netaspid-ui-kit'

export const example = <RangePicker start="2026-12-01" onChange={(start, end) => console.log(start, end)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `start` | Optional | `string` |
| `end` | Optional | `string` |
| `value` | Optional | `DateRange` |
| `defaultValue` | Optional | `DateRange` |
| `disabled` | Optional | `boolean` |
| `names` | Optional | `readonly [string, string]` |
| `onChange` | Optional | `((start: string, end: string) => void)` |

[Migration guide](../migration.md)
