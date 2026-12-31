# RAID

Pass unit, disks as shown below. The package exports RAIDProps for the full input and callback types.

```tsx
import { RAID } from 'netaspid-ui-kit'


export const example = <RAID unit="TB" disks={[2,2,2,2]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `Level` |
| `defaultValue` | Optional | `Level` |
| `onChange` | Optional | `((next: Level) => void)` |
| `disks` | Required | `readonly number[]` |
| `unit` | Required | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
