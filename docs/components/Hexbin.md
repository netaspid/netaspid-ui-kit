# Hexbin

Pass equally sized series. Each sample contributes to a hexagonal bin based on the sample index and its value. Darker cells represent more observations. The highlighted cells include the selected sample.

```tsx
import { Hexbin } from 'netaspid-ui-kit'


export const example = <Hexbin label="Throughput" series={[{name:"Input",values:[0,12,4]},{name:"Output",values:[8,9,10]}]} onChange={data => console.log(data)} />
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

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
