# TimeBrush

Use TimeBrush with equal-length numeric series. The selected sample is a zero-based index. Supply axis labels and units through labels and unit.

```tsx
import { TimeBrush } from 'netaspid-ui-kit'


export const example = <TimeBrush label="Throughput" series={[{name:"Input",values:[0,12,4]},{name:"Output",values:[8,9,10]}]} onChange={index => console.log(index)} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `series` | Required | `readonly Series[] \| { read: readonly number[]; write: readonly number[]; }` |
| `labels` | Optional | `readonly string[]` |
| `unit` | Optional | `string` |
| `minimum` | Optional | `number` |
| `maximum` | Optional | `number` |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `range` | Optional | `Bounds` |
| `defaultRange` | Optional | `Bounds` |
| `onRangeChange` | Optional | `((bounds: Bounds) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
